function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} width="13" height="13" viewBox="0 0 24 24" fill="currentColor"
          className={s <= rating ? 'star-filled' : 'star-empty'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name, avatarColor }) {
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center text-white font-body font-semibold text-sm flex-shrink-0"
      style={{ backgroundColor: avatarColor || '#B8FF4A', color: '#0A0F0A' }}
    >
      {initials}
    </div>
  );
}

export default function TestimonialCard({ name, role, review, rating, avatarColor, featured = false }) {
  return (
    <article
      className={`rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 border ${
        featured
          ? 'bg-lime/10 border-lime/20 hover:border-lime/40'
          : 'bg-surface border-white/5 hover:border-white/10'
      }`}
      aria-label={`Review by ${name}`}
    >
      {/* Quote icon */}
      <svg width="28" height="28" viewBox="0 0 32 32" fill="none"
        className={featured ? 'text-lime/40' : 'text-lime/20'}>
        <path
          d="M9.5 19.5C9.5 21.985 7.485 24 5 24S0.5 21.985 0.5 19.5 2.515 15 5 15c.343 0 .677.034 1 .097V10C2.686 10.582 0.5 14.124 0.5 18.5v7h9v-6H9.5zm17 0C26.5 21.985 24.485 24 22 24s-4.5-2.015-4.5-4.5 2.015-4.5 4.5-4.5c.343 0 .677.034 1 .097V10C19.686 10.582 17.5 14.124 17.5 18.5v7h9v-6h-.5z"
          fill="currentColor"
        />
      </svg>

      <p className={`font-body text-sm leading-relaxed flex-1 ${featured ? 'text-white/80' : 'text-text-secondary'}`}>
        {review}
      </p>

      <StarRating rating={rating} />

      <div className="flex items-center gap-3 pt-2 border-t border-white/5">
        <Avatar name={name} avatarColor={featured ? '#B8FF4A' : avatarColor} />
        <div>
          <p className={`font-display text-sm font-semibold ${featured ? 'text-white' : 'text-white'}`}>{name}</p>
          <p className={`font-body text-xs ${featured ? 'text-lime/60' : 'text-text-secondary'}`}>{role}</p>
        </div>
      </div>
    </article>
  );
}
