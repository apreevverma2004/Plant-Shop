export default function SectionTitle({ tag, title, subtitle, centered, id }) {
  return (
    <div className={centered ? 'text-center' : ''}>
      {tag && (
        <span className="inline-flex items-center gap-2 text-lime text-xs font-body font-semibold tracking-widest uppercase mb-4">
          <span className="w-6 h-px bg-lime/40 rounded-full" />
          {tag}
          <span className="w-6 h-px bg-lime/40 rounded-full" />
        </span>
      )}
      <h2 id={id} className="section-title mb-4">{title}</h2>
      {subtitle && (
        <p className="font-body text-text-secondary text-base leading-relaxed max-w-xl">{subtitle}</p>
      )}
    </div>
  );
}
