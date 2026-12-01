import test from 'node:test';
import assert from 'node:assert/strict';
import { askRookAgent } from '../src/services/rookClient.js';
import { generateFallbackResponse } from '../src/services/rookFallback.js';
import { experienceData, profileData, projects } from '../src/data/portfolio.js';
import { CHAPTERS } from '../src/data/chapters.js';
import { systemPrompt } from '../server/rook/context.mjs';
import {
  getRookAction,
  getRookGuidance,
  getRookSuggestions,
  rookActionReply,
} from '../src/features/rook/rookConversationModel.js';

async function mocked(fetchImpl, run) {
  const saved = globalThis.fetch;
  globalThis.fetch = fetchImpl;
  try {
    await run();
  } finally {
    globalThis.fetch = saved;
  }
}
const messages = [{ role: 'user', content: 'What does Raj work on?' }];
test('live response is marked as DeepSeek and credential-free', async () => {
  let mode, request;
  await mocked(
    async (url, init) => {
      request = { url, init };
      return new Response(
        JSON.stringify({
          answer: 'Raj builds native iOS apps.',
          source: 'deepseek',
          model: 'deepseek-flash',
        }),
      );
    },
    async () => {
      const answer = await askRookAgent({ messages, onMode: (m) => (mode = m) });
      assert.equal(answer, 'Raj builds native iOS apps.');
    },
  );
  assert.equal(request.url, '/api/rook');
  assert.equal(request.init.headers.Authorization, undefined);
  assert.deepEqual(mode, { source: 'deepseek', model: 'deepseek-flash' });
});
test('provider/server failure produces an explicitly marked local fallback', async () => {
  for (const status of [401, 429, 502, 504]) {
    let mode;
    await mocked(
      async () => new Response(JSON.stringify({ error: 'unavailable' }), { status }),
      async () => {
        const answer = await askRookAgent({ messages, onMode: (m) => (mode = m) });
        assert.match(answer, /since May 2022/i);
      },
    );
    assert.equal(mode.source, 'preset');
  }
});
test('non-JSON or empty live responses do not masquerade as success', async () => {
  for (const payload of [
    '<html>Missing backend</html>',
    JSON.stringify({ answer: '', source: 'deepseek' }),
  ]) {
    let mode;
    await mocked(
      async () => new Response(payload),
      async () => {
        await askRookAgent({ messages, onMode: (m) => (mode = m) });
      },
    );
    assert.equal(mode.source, 'preset');
  }
});
test('cancellation does not silently substitute a fallback answer', async () => {
  const controller = new AbortController();
  controller.abort();
  let mode;
  await mocked(
    async () => {
      throw new DOMException('Aborted', 'AbortError');
    },
    async () => {
      await assert.rejects(
        () => askRookAgent({ messages, signal: controller.signal, onMode: (m) => (mode = m) }),
        { name: 'AbortError' },
      );
    },
  );
  assert.equal(mode, undefined);
});

test('saved project answers treat Hermes as one project with both clients', () => {
  const reply = generateFallbackResponse('Tell me about Hermes Companion Web');
  assert.ok(reply.startsWith('### Hermes Companion\n'));
  assert.ok(reply.includes('TypeScript'));
  assert.ok(reply.includes('hermes-companion-app'));
  assert.ok(!reply.includes('hermes-companion-web'));
  const collection = generateFallbackResponse('List the projects');
  assert.equal((collection.match(/• /g) || []).length, 6);
  assert.ok(!collection.includes('FitPro'));
  const hands = generateFallbackResponse('What is Hermes Hands?');
  assert.match(hands, /^### Hands\n/);
  assert.match(hands, /without ADB or root/);
  assert.doesNotMatch(
    generateFallbackResponse('What hands-on work has Raj done with Swift?'),
    /^### Hands\n/,
  );
});

test('the Hands project only matches when the question is about device control', () => {
  for (const question of [
    'Does Raj have hands on experience with SwiftUI?',
    'Show me hands-free features',
    'What hands‑on iOS work has Raj done?',
  ]) {
    assert.ok(!generateFallbackResponse(question).startsWith('### Hands'), question);
  }
  for (const question of [
    'Tell me about Hands',
    'How does Hands control my phone screen?',
    'What uses Shizuku on Android?',
    'Does Hermes Hands need a virtual display?',
  ]) {
    const reply = generateFallbackResponse(question);
    assert.ok(reply.startsWith('### Hands'), question + ' → ' + reply.slice(0, 40));
  }
});

test('freelance and earlier-work answers use shared facts without inventing employment dates', () => {
  const freelanceWork = experienceData.find((item) => item.id === 'college-startup-work');
  for (const question of [
    'Tell me about Raj’s startup experience',
    'What Android apps did Raj work on during college?',
    'What freelance development work has Raj done?',
    'What React web work did Raj do in college?',
    'Tell me about Raj’s earlier work',
  ]) {
    const reply = generateFallbackResponse(question);
    assert.ok(reply.includes(freelanceWork.description));
    assert.ok(reply.includes(freelanceWork.role));
    assert.ok(reply.includes(freelanceWork.company));
    assert.match(reply, /freelance projects/i);
    assert.doesNotMatch(reply, /\b(?:19|20)\d{2}\b|full-time/i);
  }

  for (const question of ['Which college did Raj attend?', 'What is Raj’s degree?']) {
    assert.match(generateFallbackResponse(question), /Education details are not listed/);
  }
});

test('current freelance enquiries use shared availability and Contact without replacing work evidence', () => {
  const availability = profileData.availability;
  const historicalWork = experienceData.find((item) => item.id === 'college-startup-work');
  for (const question of [
    'Is Raj available for freelance?',
    'Are you taking freelance projects?',
    'What freelance services does Raj offer?',
    'Can they take on freelance work involving native libraries?',
    'Does Raj offer consulting?',
  ]) {
    const reply = generateFallbackResponse(question);
    assert.ok(reply.includes(availability.headline), question);
    assert.ok(reply.includes(availability.description), question);
    assert.ok(!reply.includes(historicalWork.description), question);
    assert.doesNotMatch(reply, /\b\d+\s*(?:hours?|days?)\b|per hour|hourly rate/i);
    assert.match(reply, /Contact chapter/);
    assert.deepEqual(getRookGuidance(question).evidence, [
      { label: 'View contact', href: '#contact' },
    ]);
  }
  const previousProject = [
    { role: 'assistant', topic: { chapter: 'projects', projectName: 'Tally' } },
  ];
  assert.equal(
    getRookGuidance('Can they take on freelance work?', previousProject).topic.chapter,
    'contact',
  );
  assert.match(
    generateFallbackResponse('What freelance work has Raj done in college?'),
    /Android & React development/,
  );
  assert.match(
    generateFallbackResponse('How do native platform libraries use BYOK in freelance projects?'),
    /^\*\*iOS Platform Libraries/,
  );
  assert.match(generateFallbackResponse('What Swift skills does Raj have?'), /• Swift/);
  assert.equal(
    getRookGuidance('Tell me about Hermes Companion freelance work').topic.projectName,
    'Hermes Companion',
  );
  const facts = JSON.parse(systemPrompt.split('AUTHORITATIVE FACTS:\n')[1]);
  assert.deepEqual(facts.profile.availability, availability);
});

test('employment availability questions use shared availability without catching role history', () => {
  const { headline } = profileData.availability;
  for (const question of [
    'Is Raj open to full-time roles?',
    'Is he looking for a new job?',
    'Is Raj available for work?',
    'Are you open to new opportunities?',
  ]) {
    const reply = generateFallbackResponse(question);
    assert.ok(reply.includes(headline), question);
    assert.match(reply, /Contact chapter/, question);
    assert.equal(getRookGuidance(question).topic.chapter, 'contact', question);
  }
  for (const question of [
    'What is Raj’s current role?',
    'Is Raj interested in volunteering work?',
    'Tell me about the app revamp',
  ]) {
    assert.ok(!generateFallbackResponse(question).includes(headline), question);
  }
});

test('project answers distinguish deprecated Ara from its public successor in development', () => {
  const ara = generateFallbackResponse('How did Raj implement memory and orchestration in Ara?');
  assert.ok(ara.startsWith('### Ara → Agent OS\n'));
  assert.ok(
    !generateFallbackResponse('Tell me about Raj’s character').startsWith('### Ara → Agent OS\n'),
  );
  assert.match(ara, /included implementing specialist agents/);
  assert.match(ara, /Firestore/);
  assert.match(ara, /model context limits still apply/);
  assert.match(ara, /source remains private/);
  assert.match(
    ara,
    /\[Earlier Ara prototype \(deprecated\)\]\(https:\/\/agent-agnes-ai\.web\.app\/\)/,
  );
  assert.match(ara, /hosted interface last reviewed displayed the Nexus name/);
  assert.match(ara, /Ara is deprecated/);
  assert.match(ara, /Agent OS.*in development/);
  assert.match(ara, /https:\/\/github.com\/coding-nyx\/agent-os/);
  const tally = generateFallbackResponse('How does Tally import statements and recover data?');
  assert.match(tally, /column mapping, date review and duplicate detection/);
  assert.match(tally, /JSON backup, restore and migration/);
  assert.doesNotMatch(
    tally,
    /public soon|repository is currently private|Open-source release planned/,
  );
  assert.match(tally, /https:\/\/github\.com\/coding-nyx\/tally/);
  assert.match(tally, /Source/);
  const integration = generateFallbackResponse(
    'Can Hermes or ChatGPT upload statements through Tally MCP?',
  );
  assert.match(integration, /stdio MCP bridge backed by a shared-ledger REST service/);
  assert.match(integration, /statement upload\/import/);
  assert.match(integration, /Supports compatible AI clients/);
  assert.doesNotMatch(integration, /in progress|intended Hermes/);
  assert.match(integration, /Hermes and ChatGPT workflows/);
});

test('iOS component questions return work evidence rather than a generic skill list', () => {
  const reply = generateFallbackResponse('Tell me about Raj’s iOS spreadsheet work');
  assert.ok(reply.includes(experienceData[0].description));
  assert.match(reply, /requirements/);
  assert.match(reply, /UICollectionViewLayout/);
  assert.match(reply, /layout attributes/);
  assert.match(reply, /Xcode Instruments/);
  assert.match(reply, /reindexing/);
  assert.match(reply, /layout-item creation/);
  assert.equal(
    getRookGuidance('Tell me about Raj’s iOS spreadsheet work').evidence[0].href,
    '#experience',
  );
  const kanban = generateFallbackResponse(
    'What Kanban column background layout problem did Raj investigate?',
  );
  assert.match(kanban, /refresh-control backgrounds/);
  assert.match(kanban, /variable card counts and heights/);
  assert.match(kanban, /separate measurement of the full column/);
  const navigation = generateFallbackResponse(
    'How did Raj componentize product navigation for iPad and phone?',
  );
  assert.match(navigation, /three-panel split view/);
  assert.match(navigation, /traitCollection/);
  assert.match(navigation, /parent layout supplied navigation items and callbacks/);
  const skills = generateFallbackResponse('What Swift skills does Raj have?');
  assert.match(skills, /Swift/);
  assert.equal(getRookGuidance('What Swift skills does Raj have?').evidence[0].href, '#skills');
});

test('component integration questions describe the MCP and anonymous adoption', () => {
  const reply = generateFallbackResponse('How is the component integration MCP used?');
  assert.match(reply, /APIs and documentation/);
  assert.match(reply, /product team uses it/);
  assert.doesNotMatch(reply, /\[ACTION:/);
});

test('platform capability and feature-pipeline questions use the ongoing library experience', () => {
  const work = experienceData[0].projects.find(
    (item) => item.id === 'platform-library-integration',
  );
  for (const question of [
    'What iOS platform libraries is Raj developing?',
    'How does Raj wrap Apple frameworks?',
    'How do feature pipelines combine native capabilities with custom models?',
    'How does the contact integration work?',
    'How does the contact framework work?',
    'What contact access libraries is Raj developing?',
    'How does the contact library work?',
    'What contacts work is Raj developing?',
    'How is Apple Intelligence integrated?',
    'What is Raj’s SpeechAnalyzer work?',
    'What speech analysis work is Raj doing?',
    'How is Continuity integrated?',
    'How is Vision used in native features?',
    'What does inbuilt mean in Raj’s libraries?',
    'What is the bring-your-own-key support?',
    'How do the feature libraries use BYOK?',
  ]) {
    const reply = generateFallbackResponse(question);
    assert.ok(reply.startsWith(`**${work.name}**`), question);
    assert.ok(reply.includes(work.desc), question);
    assert.match(reply, /ongoing/i);
    assert.match(reply, /separate from the component integration MCP and the AI SDLC prototype/);
    assert.doesNotMatch(reply, /four teams|four apps|currently uses it|\[ACTION:/i);
    assert.deepEqual(getRookGuidance(question).evidence, [
      { label: 'View experience', href: '#experience' },
    ]);
  }
  assert.match(generateFallbackResponse('What does inbuilt mean?'), /Zoho R&D libraries/);
});

test('platform routing preserves personal contact, named projects and existing component workflows', () => {
  for (const question of [
    'How do I contact Raj about Apple Intelligence?',
    'What is Raj’s email for discussing platform libraries?',
    'How can I contact you about Apple Intelligence?',
    'Can I email him about native libraries?',
    'How can I contact them about Continuity?',
    'Where can I email questions about platform libraries?',
    'Can I send a message about Apple Intelligence?',
    'How can I reach out about native libraries?',
    'How do I get in touch about platform libraries?',
    'Who should I contact about the contact framework?',
    'What phone number can I use to discuss Apple Intelligence?',
  ]) {
    assert.match(generateFallbackResponse(question), /Contact chapter/);
    assert.deepEqual(getRookGuidance(question).evidence, [
      { label: 'View contact', href: '#contact' },
    ]);
  }
  const namedProject = 'Does Tally use Apple Intelligence?';
  assert.match(generateFallbackResponse(namedProject), /^### Tally\n/);
  assert.equal(getRookGuidance(namedProject).topic.projectName, 'Tally');

  const mcp = generateFallbackResponse('What does the component integration MCP expose?');
  assert.match(mcp, /APIs and documentation/);
  assert.doesNotMatch(mcp, /platform-library|iOS Platform Libraries/);
  const sdlc = generateFallbackResponse(
    'How does the AI SDLC feature pipeline generate components?',
  );
  assert.match(sdlc, /AI SDLC for UI components/);
  assert.match(sdlc, /development tasks, test cases and accessibility identifiers/);
  assert.doesNotMatch(sdlc, /iOS Platform Libraries/);

  for (const [question, workId] of [
    ['Does the AI SDLC prototype use Apple Intelligence?', 'ai-sdlc-prototype'],
    ['Does the component integration MCP expose native libraries?', 'component-integration-mcp'],
  ]) {
    const work = experienceData[0].projects.find((item) => item.id === workId);
    const reply = generateFallbackResponse(question);
    assert.ok(reply.includes(`**${work.name}**`), question);
    assert.ok(reply.includes(work.desc), question);
    assert.doesNotMatch(reply, /^\*\*iOS Platform Libraries/);
    assert.deepEqual(getRookGuidance(question).evidence, [
      { label: 'View experience', href: '#experience' },
    ]);
  }
});

test('explicit contact follow-ups replace the previous project topic', () => {
  const messages = [{ role: 'assistant', topic: { chapter: 'projects', projectName: 'Tally' } }];
  for (const question of [
    'Can I email him about it?',
    'How can I send a message about these platform libraries?',
    'How can I contact the team about this contact integration?',
  ]) {
    const guidance = getRookGuidance(question, messages);
    assert.deepEqual(guidance.topic, { chapter: 'contact' }, question);
    assert.deepEqual(guidance.evidence, [{ label: 'View contact', href: '#contact' }]);
    assert.equal(guidance.question, question);
    assert.match(generateFallbackResponse(guidance.question), /Contact chapter/);
  }
});

test('live Rook receives the same platform-library facts as saved replies', () => {
  const work = experienceData[0].projects.find(
    (item) => item.id === 'platform-library-integration',
  );
  const facts = JSON.parse(systemPrompt.split('AUTHORITATIVE FACTS:\n')[1]);
  const liveWork = facts.experience[0].work.find((item) => item.name === work.name);
  assert.equal(liveWork.description, work.desc);
  assert.match(liveWork.description, /^Building/, 'work stays described as ongoing');
  for (const capability of ['Contacts', 'Speech', 'Vision', 'Continuity'])
    assert.ok(liveWork.description.includes(capability));
  assert.match(liveWork.description, /Zoho R&D libraries/);
  assert.match(liveWork.description, /custom models and external libraries or APIs/);
  assert.match(liveWork.description, /bring-your-own-key support where applicable/);
});

test('AI SDLC questions explain the workflow without naming internal examples', () => {
  const reply = generateFallbackResponse('How does the AI SDLC framework generate components?');
  assert.match(reply, /AI SDLC for UI components/);
  assert.match(reply, /development tasks, test cases and accessibility identifiers/);
  assert.match(reply, /targeting iOS and Android/);
  assert.match(reply, /new version or feature addition/);
  assert.doesNotMatch(reply, /Kanban v2|bottom.bar|Used for/);
  assert.doesNotMatch(reply, /\[ACTION:/);
});

test('production delivery questions include release and maintenance contributions', () => {
  const reply = generateFallbackResponse('What production releases and bug fixes did Raj work on?');
  assert.match(reply, /features, fixes and releases/);
  assert.match(reply, /major app revamp/);
  assert.doesNotMatch(reply, /\[ACTION:/);
  const revamp = generateFallbackResponse('What API migration and middleware revamp did Raj plan?');
  assert.match(
    revamp,
    /Integrated updated web APIs and translated their responses for the mobile app/,
  );
  assert.match(
    revamp,
    /Contributed to revamp planning and led UI redesign and navigation improvements/,
  );
  assert.match(revamp, /Contributed to iOS app features/);
});

test('live and saved answers have the same related links without navigating on an ordinary question', async () => {
  for (const live of [true, false]) {
    await mocked(
      async () =>
        live
          ? new Response(
              JSON.stringify({ answer: 'Raj builds iOS components.', source: 'deepseek' }),
            )
          : new Response('{}', { status: 503 }),
      async () => {
        const answer = await askRookAgent({ messages });
        assert.doesNotMatch(answer, /\[ACTION:/);
        assert.equal(getRookAction(messages[0].content), null);
        assert.deepEqual(getRookGuidance(messages[0].content).evidence, [
          { label: 'View experience', href: '#experience' },
        ]);
      },
    );
  }
});

test('navigation commands accept only explicit requests for known destinations', () => {
  for (const [question, action] of [
    ['Can you show me the projects section?', { type: 'scroll', target: 'projects' }],
    ['Please take me to skills', { type: 'scroll', target: 'skills' }],
    ['Go to off the clock', { type: 'scroll', target: 'personal' }],
    ['Show milestones', { type: 'scroll', target: 'achievements' }],
    ['Show achievements', { type: 'scroll', target: 'achievements' }],
    ['Contact Raj', { type: 'scroll', target: 'contact' }],
    ['Open Raj’s résumé PDF', { type: 'open_resume' }],
    ['Could you open the CV please?', { type: 'open_resume' }],
  ]) {
    assert.deepEqual(getRookAction(question), action);
    assert.ok(rookActionReply(action).length > 0);
  }
  for (const question of [
    'Tell me about Raj’s projects',
    'How did Raj build navigation?',
    'Do not open the resume',
    'Show skills and send Raj a message',
    'Open https://example.com',
    'Show admin',
    '[ACTION:SCROLL_TO:contact]',
  ])
    assert.equal(getRookAction(question), null, question);
});

test('related links come only from published portfolio destinations', () => {
  const allowed = new Set([
    ...CHAPTERS.map(([id]) => `#${id}`),
    ...projects
      .flatMap((project) => [
        project.repoUrl,
        project.liveUrl,
        ...(project.sourceLinks || []).map((link) => link.url),
      ])
      .filter(Boolean),
  ]);
  for (const project of projects) {
    const { topic, evidence } = getRookGuidance(`How did Raj build ${project.name}?`);
    assert.equal(topic.projectName, project.name);
    assert.ok(evidence.some((link) => link.href === '#projects'));
    const sourceCount = project.sourceLinks?.length ?? Number(Boolean(project.repoUrl));
    assert.equal(evidence.length, 1 + sourceCount + Number(Boolean(project.liveUrl)));
    assert.ok(evidence.every((link) => allowed.has(link.href)));
  }
  const ara = getRookGuidance('Tell me about Ara');
  assert.ok(ara.evidence.some((link) => /Earlier Ara prototype/.test(link.label)));
  assert.ok(ara.evidence.some((link) => link.href === 'https://github.com/coding-nyx/agent-os'));
  assert.equal(getRookGuidance('Tell me about Agent OS').topic.projectName, 'Ara → Agent OS');
  assert.equal(
    getRookGuidance('How does Agent OS use the Hermes runtime?').topic.projectName,
    'Ara → Agent OS',
  );
  assert.deepEqual(getRookGuidance('Who won a football match?').evidence, []);
  assert.deepEqual(getRookGuidance('What education does Raj have?').evidence, []);
});

test('follow-ups keep the topic in both answer paths and explicit new projects take precedence', () => {
  const messages = [
    {
      role: 'assistant',
      content: 'Ara is a personal prototype.',
      topic: { chapter: 'projects', projectName: 'Ara → Agent OS' },
    },
  ];
  const followUp = getRookGuidance('What are its limitations?', messages);
  assert.equal(followUp.topic.projectName, 'Ara → Agent OS');
  assert.match(followUp.question, /Portfolio topic: Ara/);
  const fallback = generateFallbackResponse(followUp.question);
  assert.match(fallback, /Ara → Agent OS — limitations/);
  assert.match(fallback, /model context limits still apply/);
  const switched = getRookGuidance('How does Tally do that?', messages);
  assert.equal(switched.topic.projectName, 'Tally');
  assert.equal(switched.question, 'How does Tally do that?');
  assert.equal(getRookGuidance('How does that work?').topic, null);
});

test('suggestions follow the completed topic, remove used questions, and leave no empty repeated row', () => {
  const history = [{ role: 'assistant', content: 'Hello' }];
  assert.equal(getRookSuggestions(history).length, 3);
  history.push({ role: 'user', content: 'WHAT DOES RAJ WORK ON?' });
  assert.ok(
    !getRookSuggestions(history).some(({ question }) => question === 'What does Raj work on?'),
  );
  const topic = { chapter: 'projects', projectName: 'Ara → Agent OS' };
  history.push({ role: 'assistant', content: 'Ara', topic });
  const choices = getRookSuggestions(history);
  assert.equal(choices.length, 3);
  assert.ok(choices.every(({ question }) => question.includes('Ara')));
  assert.deepEqual(history.at(-1).topic, topic);
  for (const { question } of choices) {
    history.push(
      { role: 'user', content: question },
      { role: 'assistant', content: 'Answer', topic },
    );
  }
  assert.deepEqual(getRookSuggestions(history), []);
});

test('long Unicode history stays within the request byte budget without losing the current question', async () => {
  let body;
  const content = '界'.repeat(2000);
  const history = Array.from({ length: 12 }, (_, index) => ({
    role: index === 11 ? 'user' : 'assistant',
    content: index === 11 ? 'Current question' : content,
    evidence: [{ href: '#projects', label: 'View projects' }],
    topic: { chapter: 'projects' },
    source: 'preset',
  }));
  await mocked(
    async (_url, options) => {
      body = options.body;
      return new Response(JSON.stringify({ answer: 'ok', source: 'deepseek', model: 'test' }));
    },
    async () => {
      await askRookAgent({ messages: history });
    },
  );
  assert.ok(Buffer.byteLength(body) <= 24000);
  const sent = JSON.parse(body).messages;
  assert.equal(sent.at(-1).content, 'Current question');
  assert.ok(sent.every((message) => Object.keys(message).join(',') === 'role,content'));
  assert.ok(sent.length < 12);
});

test('Rook shares the Servion and testing updates with online and fallback visitors', () => {
  const facts = JSON.parse(systemPrompt.split('AUTHORITATIVE FACTS:\n')[1]);
  const servion = facts.experience.find(({ company }) => company === 'Servion Global Solutions');
  assert.equal(servion.description, 'Web development with an enterprise software team.');
  assert.match(
    generateFallbackResponse('What did Raj do at Servion?'),
    /Web development with an enterprise software team/,
  );
  const testing = ['XCTest', 'XCUITest', 'Unit testing', 'UI Automator', 'Appium'];
  assert.deepEqual(
    facts.skills.filter((skill) => skill.category === 'Testing').map(({ name }) => name),
    testing,
  );
  for (const name of testing)
    assert.ok(generateFallbackResponse('Does Raj know Appium?').includes(name));
});

test('RookMessage opens external and root-relative Markdown links in a new tab', async () => {
  const { readFileSync } = await import('node:fs');
  const source = readFileSync(
    new URL('../src/features/rook/RookMessage.jsx', import.meta.url),
    'utf8',
  );
  assert.match(source, /<ReactMarkdown\s+components=\{markdownComponents\}>/);
  assert.match(source, /\^\(\?:https\?:\\\/\\\/\|\\\/\)\/i\.test\(href\)/);
  assert.match(source, /target:\s*'_blank',\s*rel:\s*'noreferrer'/);
});
