import { useState } from 'react';

function HeartIcon({ filled }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6h18M16 10a4 4 0 01-8 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlantSVG({ type = 'monstera', color = '#B8FF4A' }) {
  const plants = {
    monstera: (
      <g>
        <path d="M100 160 Q80 120 50 100 Q75 110 90 140 Q95 150 100 160Z" fill={color} opacity="0.92" />
        <path d="M100 155 Q125 110 155 95 Q135 112 118 142 Q110 150 100 155Z" fill={color} opacity="0.85" />
        <path d="M100 140 Q90 105 95 75 Q102 105 105 138Z" fill={color} opacity="0.7" />
        <line x1="100" y1="160" x2="100" y2="185" stroke="#6DFF6D" strokeWidth="2.5" />
        <path d="M65 185 Q82 177 100 185 Q118 177 140 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="78" cy="128" rx="5" ry="4" fill="rgba(0,0,0,0.2)" opacity="0.6" />
        <ellipse cx="120" cy="120" rx="5" ry="4" fill="rgba(0,0,0,0.2)" opacity="0.6" />
      </g>
    ),
    snake: (
      <g>
        <rect x="82" y="60" width="14" height="115" rx="7" fill={color} opacity="0.9" />
        <rect x="100" y="70" width="14" height="105" rx="7" fill={color} opacity="0.8" />
        <rect x="72" y="80" width="12" height="95" rx="6" fill={color} opacity="0.7" />
        <rect x="82" y="90" width="14" height="3" rx="1.5" fill="rgba(0,0,0,0.2)" opacity="0.4" />
        <rect x="82" y="115" width="14" height="3" rx="1.5" fill="rgba(0,0,0,0.2)" opacity="0.4" />
        <rect x="100" y="100" width="14" height="3" rx="1.5" fill="rgba(0,0,0,0.2)" opacity="0.4" />
        <line x1="95" y1="175" x2="95" y2="185" stroke="#6DFF6D" strokeWidth="2.5" />
        <path d="M65 185 Q80 178 95 185 Q110 178 128 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    cactus: (
      <g>
        <rect x="88" y="100" width="22" height="85" rx="11" fill={color} />
        <rect x="60" y="120" width="35" height="16" rx="8" fill={color} opacity="0.9" />
        <rect x="55" y="100" width="18" height="42" rx="9" fill={color} opacity="0.85" />
        <rect x="102" y="130" width="35" height="14" rx="7" fill={color} opacity="0.9" />
        <rect x="115" y="110" width="18" height="38" rx="9" fill={color} opacity="0.85" />
        {[105, 115, 125, 135, 145].map((y, i) => (
          <line key={i} x1="88" y1={y} x2="82" y2={y - 4} stroke="#6DFF6D" strokeWidth="1" opacity="0.6" />
        ))}
        <path d="M70 185 Q83 178 96 185 Q109 178 122 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    pothos: (
      <g>
        <path d="M95 130 Q70 100 60 70 Q80 90 90 120 Q92 125 95 130Z" fill={color} opacity="0.9" />
        <path d="M95 135 Q125 105 140 75 Q122 95 105 127 Q101 132 95 135Z" fill={color} opacity="0.85" />
        <path d="M95 115 Q100 80 98 55 Q99 80 100 113Z" fill={color} opacity="0.75" />
        <path d="M95 145 Q65 130 55 105 Q72 120 88 140Z" fill={color} opacity="0.7" />
        <path d="M95 148 Q130 135 145 112 Q128 125 103 143Z" fill={color} opacity="0.7" />
        <line x1="95" y1="155" x2="95" y2="185" stroke="#6DFF6D" strokeWidth="2.5" />
        <path d="M65 185 Q80 178 95 185 Q110 178 130 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    fern: (
      <g>
        {[-25, -12, 0, 12, 25].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 95 160)`}>
            <path d={`M95 160 Q${85 - i * 1} ${130 - i * 4} ${75 - i * 2} ${100 - i * 4}`} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
            {[0.25, 0.5, 0.75].map((t, j) => {
              const x = 95 + (75 - 95) * t;
              const y = 160 + (100 - 160) * t;
              return <ellipse key={j} cx={x} cy={y} rx="5" ry="3" transform={`rotate(${-angle - 40} ${x} ${y})`} fill={color} opacity="0.85" />;
            })}
          </g>
        ))}
        <line x1="95" y1="165" x2="95" y2="185" stroke="#6DFF6D" strokeWidth="2.5" />
        <path d="M65 185 Q80 178 95 185 Q110 178 130 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    palm: (
      <g>
        <line x1="95" y1="185" x2="95" y2="110" stroke="#5A4A30" strokeWidth="5" strokeLinecap="round" />
        <path d="M95 115 Q65 90 50 60 Q72 80 88 110Z" fill={color} opacity="0.92" />
        <path d="M95 115 Q130 85 150 58 Q128 80 102 110Z" fill={color} opacity="0.85" />
        <path d="M95 112 Q78 80 80 50 Q88 80 95 110Z" fill={color} opacity="0.75" />
        <path d="M95 112 Q115 78 118 50 Q108 80 96 110Z" fill={color} opacity="0.75" />
        <path d="M65 185 Q80 178 95 185 Q110 178 130 185" stroke="#3A4A3A" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
  };

  return (
    <svg viewBox="0 0 190 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      <rect width="190" height="200" fill="transparent" />
      {plants[type] || plants.monstera}
    </svg>
  );
}

export default function PlantCard({
  name = 'Plant Name',
  price = 19.99,
  originalPrice = null,
  category = 'Indoor Plant',
  plantType = 'monstera',
  color = '#B8FF4A',
  badge = null,
  rating = 4.5,
  reviewCount = 128,
  bgColor = '#111811',
}) {
  const [wished, setWished] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  // Convert light bgColors to dark equivalents
  const darkBg = '#111811';

  return (
    <article className="plant-card group relative" aria-label={name}>
      {/* Card image area */}
      <div
        className="relative overflow-hidden h-48 md:h-52 flex items-end justify-center"
        style={{ backgroundColor: darkBg }}
      >
        {/* Subtle glow behind plant */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-28 h-28 rounded-full" style={{ background: 'radial-gradient(circle, rgba(184,255,74,0.1) 0%, transparent 70%)' }} />
        </div>

        {/* Badge */}
        {badge && (
          <span className="absolute top-3 left-3 bg-lime text-dark text-[10px] font-body font-bold px-2.5 py-1 rounded-full z-10 tracking-wide">
            {badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setWished(!wished)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all duration-200 focus:outline-none border ${
            wished
              ? 'bg-red-500/10 text-red-400 border-red-500/20'
              : 'bg-white/5 text-text-secondary hover:text-red-400 hover:bg-red-500/10 border-white/8'
          }`}
          aria-label={wished ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
        >
          <HeartIcon filled={wished} />
        </button>

        {/* Plant illustration */}
        <div className="w-28 h-36 md:w-32 md:h-40 transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2 relative z-10">
          <PlantSVG type={plantType} color="#B8FF4A" />
        </div>

        {/* Quick add overlay */}
        <div className="absolute inset-0 bg-dark/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
          <button
            onClick={handleCart}
            className="flex items-center gap-2 bg-lime text-dark px-5 py-2.5 rounded-full font-body font-semibold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-lime-bright"
          >
            <CartIcon />
            {addedToCart ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="font-body text-xs text-lime/60 uppercase tracking-widest mb-1">{category}</p>
        <h3 className="font-display text-base font-semibold text-white mb-2 leading-snug">{name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} width="11" height="11" viewBox="0 0 24 24" fill="currentColor"
                className={star <= Math.floor(rating) ? 'star-filled' : 'star-empty'}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span className="font-body text-xs text-text-secondary">({reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold text-lime">${price.toFixed(2)}</span>
            {originalPrice && (
              <span className="font-body text-sm text-muted line-through">${originalPrice.toFixed(2)}</span>
            )}
          </div>
          <button
            onClick={handleCart}
            className="w-8 h-8 bg-lime text-dark rounded-full flex items-center justify-center hover:bg-lime-bright transition-colors duration-200 focus:outline-none hover:shadow-glow"
            aria-label={`Add ${name} to cart`}
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
