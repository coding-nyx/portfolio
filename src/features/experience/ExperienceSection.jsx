import './experience.css';
import './mobile-experience.css';
import { careerRange } from './careerTimeline.js';
import { useRef, useState } from 'react';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';
import { experienceData } from '../../data/portfolio.js';
import { publicText } from '../../utils/publicText.js';
import NextChapter from '../../shared/ui/NextChapter.jsx';
import MotionDetails from '../../shared/ui/MotionDetails.jsx';

export default function ExperienceSection() {
  const [selected, setSelected] = useState(0);
  const roleButtons = useRef([]);
  const uiDialog = useRef(null),
    uiOpener = useRef(null);
  const role = experienceData[selected];
  const notes =
    role.projects?.filter((item) =>
      [
        'adaptive-navigation-layout',
        'spreadsheet-layout-performance',
        'kanban-column-layout',
      ].includes(item.id),
    ) || [];
  const priorities = [
    'production-app-revamp',
    'reusable-product-ui',
    'platform-library-integration',
    'component-integration-mcp',
    'ai-sdlc-prototype',
    'release-and-quality',
  ];
  const rank = (id) => {
    const idx = priorities.indexOf(id);
    return idx === -1 ? priorities.length : idx;
  };
  return (
    <div className="port-section experience-d" data-design="Experience D">
      <h2 id="h-experience" tabIndex={-1}>
        Experience
      </h2>
      <p className="career-summary">Zoho · Full-time iOS engineering since May 2022</p>
      <div className="career-grid">
        <div className="career-tracks" role="group" aria-label="Career timeline">
          <div className="career-axis" aria-hidden="true">
            <span>2019</span>
            <span>2021</span>
            <span>2023</span>
            <span>{new Date().getFullYear()}</span>
          </div>
          {experienceData.map((item, index) => {
            const range = careerRange(item);
            return (
              <button
                key={item.id || item.company + item.dates}
                ref={(element) => {
                  roleButtons.current[index] = element;
                }}
                type="button"
                className="career-bar"
                data-undated={!range || undefined}
                aria-pressed={selected === index}
                aria-controls="career-detail"
                onClick={() => setSelected(index)}
                onKeyDown={(event) => {
                  if (event.altKey || event.ctrlKey || event.metaKey) return;
                  let next;
                  if (event.key === 'ArrowDown') next = (index + 1) % experienceData.length;
                  else if (event.key === 'ArrowUp')
                    next = (index - 1 + experienceData.length) % experienceData.length;
                  else if (event.key === 'Home') next = 0;
                  else if (event.key === 'End') next = experienceData.length - 1;
                  else return;
                  event.preventDefault();
                  setSelected(next);
                  roleButtons.current[next]?.focus({ preventScroll: true });
                }}
              >
                <span className="career-label">
                  <b>{item.role}</b>
                  <small>{item.company}</small>
                  {item.dates && <small className="career-dates">{item.dates}</small>}
                </span>
                {item.dates && (
                  <span className="career-mobile-date">
                    {item.dates.split(' - ').map((date, dateIndex) => (
                      <span key={date}>
                        {dateIndex > 0 && ' - '}
                        {date}
                      </span>
                    ))}
                  </span>
                )}
                {range ? (
                  <span className="career-track" aria-hidden="true">
                    <span style={range} />
                  </span>
                ) : (
                  <FiChevronRight className="career-select-icon" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
        <div className="career-panel" id="career-detail" aria-live="polite">
          {role.dates && <p className="port-eyebrow">{role.dates}</p>}
          <h3>{role.role}</h3>
          <p className="port-meta">
            {role.company}
            {role.type && ` · ${role.type}`}
          </p>
          <p>{publicText(role.description)}</p>
          {role.uiWork && (
            <button
              className="ui-work-card"
              type="button"
              aria-haspopup="dialog"
              aria-controls="ui-work-dialog"
              onClick={(event) => {
                uiOpener.current = event.currentTarget;
                uiDialog.current.showModal();
              }}
            >
              <span>
                <b>{role.uiWork.title}</b>
                <span>{role.uiWork.summary}</span>
                <span className="ui-work-action">View examples</span>
              </span>
              <span className="ui-work-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          )}
          {role.projects && (
            <ul>
              {role.projects
                .filter(
                  (item) => !notes.includes(item) && item.id !== 'component-integration-support',
                )
                .sort((a, b) => rank(a.id) - rank(b.id))
                .map((item) => (
                  <li key={item.name}>
                    <b>{item.name}</b>
                    <p>{publicText(item.displayDesc || item.desc)}</p>
                    {item.details && (
                      <MotionDetails className="career-work-details">
                        <summary>
                          How it works <FiChevronDown aria-hidden="true" />
                        </summary>
                        <div className="career-work-explanation">
                          <p>{publicText(item.details.intro)}</p>
                          <ol className="component-workflow">
                            {item.details.steps.map((step) => (
                              <li key={step.title}>
                                <h4>{step.title}</h4>
                                <p>{publicText(step.body)}</p>
                              </li>
                            ))}
                          </ol>
                          <section>
                            <h4>Adding features and new versions</h4>
                            <p>{publicText(item.details.updates)}</p>
                          </section>
                        </div>
                      </MotionDetails>
                    )}
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
      {role.uiWork && (
        <dialog
          ref={uiDialog}
          id="ui-work-dialog"
          className="portfolio-dialog ui-work-dialog"
          aria-labelledby="ui-work-title"
          aria-describedby="ui-work-intro"
          onClose={() => uiOpener.current?.focus({ preventScroll: true })}
          onClick={(event) => {
            if (event.target === event.currentTarget) uiDialog.current?.close();
          }}
        >
          <div className="portfolio-dialog-toolbar">
            <span>Component work</span>
            <button
              type="button"
              className="port-close"
              aria-label="Close UI work examples"
              onClick={() => uiDialog.current.close()}
            >
              ×
            </button>
          </div>
          <div className="portfolio-dialog-content">
            <h3 id="ui-work-title">{role.uiWork.title}</h3>
            <p id="ui-work-intro">{role.uiWork.intro}</p>
            <div className="ui-work-examples">
              {role.uiWork.examples.map((example) => (
                <section className="ui-work-example" key={example.title} aria-label={example.title}>
                  <h4>{example.title}</h4>
                  <dl>
                    {[
                      [example.contextLabel || 'Issue', example.context],
                      [example.analysisLabel || 'Investigation', example.analysis],
                      [example.changeLabel || 'Change', example.change],
                      [example.reasoningLabel || 'Why this approach', example.reasoning],
                    ]
                      .filter(([, content]) => content)
                      .map(([label, content]) => (
                        <div key={label}>
                          <dt>{label}</dt>
                          <dd>{content}</dd>
                        </div>
                      ))}
                  </dl>
                </section>
              ))}
            </div>
          </div>
        </dialog>
      )}
      <NextChapter id="projects">Projects</NextChapter>
    </div>
  );
}
