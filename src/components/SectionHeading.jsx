export default function SectionHeading({ eyebrow, title, script, align = 'center', light = false }) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`} data-reveal>
      {eyebrow && <span className="kicker">{eyebrow}</span>}
      <h2>{title}</h2>
      {script && <p className="script">{script}</p>}
      <span className="divider" aria-hidden="true"><i /><svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" /></svg><i /></span>
    </div>
  );
}
