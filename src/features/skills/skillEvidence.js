import { skillsData, projects } from '../../data/portfolio.js';

export const SKILL_GROUPS = [
  {
    name: 'Mobile — iOS & Android',
    skills: skillsData.filter((s) => s.category === 'Mobile'),
    className: 'daily',
  },
  {
    name: 'Architecture, Packaging & Data',
    skills: skillsData.filter((s) => s.category === 'Architecture'),
    className: 'comfortable',
  },
  {
    name: 'Testing, CI/CD & Diagnostics',
    skills: skillsData.filter((s) =>
      ['Testing', 'Diagnostics', 'CI/CD', 'General'].includes(s.category),
    ),
    className: 'systems',
  },
  {
    name: 'Web, Systems & AI Tooling',
    skills: skillsData.filter((s) =>
      ['Language', 'Frontend', 'Backend', 'AI', 'OS'].includes(s.category),
    ),
    className: 'comfortable',
  },
];
// Use the confirmed category data rather than inventing daily/learning claims.
export function usedIn(skill) {
  if (skill.experience === 'zoho-ios')
    return [{ label: 'Zoho · iOS apps and components', href: '#experience' }];
  if (/Swift|UIKit|SPM/.test(skill.name))
    return [{ label: 'Zoho · native component work', href: '#experience' }];
  if (skill.id === 'rest-graphql')
    return [
      { label: 'Zoho · iOS apps and components', href: '#experience' },
      { label: 'Tally', href: '#projects' },
      { label: 'Hands', href: '#projects' },
    ];
  if (skill.id === 'security-storage')
    return [
      { label: 'Zoho · iOS apps and components', href: '#experience' },
      { label: 'Hermes Companion', href: '#projects' },
    ];
  if (skill.id === 'react-native') return [{ label: 'Ara → Agent OS', href: '#projects' }];
  if (/Kotlin|Android/.test(skill.name))
    return projects
      .filter((project) => project.tags.includes('Kotlin') || project.tags.includes('Android'))
      .map((project) => ({ label: project.name, href: '#projects' }));
  if (/Linux/.test(skill.name))
    return projects
      .filter((project) => project.id === 'a0090-meta')
      .map((project) => ({ label: project.name, href: '#projects' }));
  if (/MCP/.test(skill.name))
    return [
      { label: 'Zoho · component integration tooling', href: '#experience' },
      ...projects
        .filter((project) => project.tags.includes('MCP'))
        .map((project) => ({ label: project.name, href: '#projects' })),
    ];
  if (/Catalyst/.test(skill.name)) return [];
  return projects
    .filter((p) =>
      p.tags.some(
        (t) =>
          t.length > 2 &&
          (skill.name.toLowerCase().includes(t.toLowerCase()) ||
            t.toLowerCase().includes(skill.name.split(' / ')[0].toLowerCase())),
      ),
    )
    .map((p) => ({ label: p.name, href: '#projects' }));
}
