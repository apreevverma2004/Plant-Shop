import Button from './Button';

const STATS = [
  { value: '500+', label: 'Plant Species' },
  { value: '10K+', label: 'Happy Customers' },
  { value: '4.9★', label: 'Average Rating' },
];

function PlantIllustration() {
  return (
    <svg viewBox="0 0 420 480" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full" aria-hidden="true">
      {/* Glow under pot */}
      <ellipse cx="210" cy="440" rx="100" ry="20" fill="rgba(184,255,74,0.12)" />

      {/* Pot */}
      <path d="M145 370 Q140 420 175 430 H245 Q280 420 275 370Z" fill="#1A2A1A" />
      <path d="M135 355 H285 Q285 375 275 370 H145 Q135 375 135 355Z" fill="#243424" />
      <rect x="165" y="358" width="60" height="4" rx="2" fill="rgba(184,255,74,0.15)" />

      {/* Main stem */}
      <path d="M210 355 Q208 280 210 200" stroke="#6DFF6D" strokeWidth="4" strokeLinecap="round" opacity="0.6" />

      {/* Large left leaf */}
      <path d="M210 280 Q150 240 125 185 Q158 205 188 265 Q195 273 210 280Z" fill="#B8FF4A" opacity="0.92" />
      <path d="M170 232 Q150 215 125 185" stroke="#6DFF6D" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

      {/* Large right leaf */}
      <path d="M210 255 Q275 210 300 152 Q268 180 238 242 Q225 250 210 255Z" fill="#B8FF4A" opacity="0.85" />
      <path d="M252 200 Q278 175 300 152" stroke="#6DFF6D" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

      {/* Mid-left */}
      <path d="M210 225 Q162 192 148 142 Q175 168 202 215 Q206 220 210 225Z" fill="#8FCC20" opacity="0.9" />

      {/* Mid-right */}
      <path d="M210 208 Q262 172 274 122 Q250 150 218 200 Q215 204 210 208Z" fill="#CBFF7A" opacity="0.8" />

      {/* Top leaf */}
      <path d="M210 200 Q200 155 205 115 Q212 152 215 195 Q213 198 210 200Z" fill="#B8FF4A" opacity="0.7" />

      {/* Decorative dots */}
      <circle cx="120" cy="168" r="4" fill="#B8FF4A" opacity="0.4" />
      <circle cx="308" cy="188" r="6" fill="#B8FF4A" opacity="0.3" />
      <circle cx="158" cy="318" r="3" fill="#B8FF4A" opacity="0.4" />
      <circle cx="310" cy="300" r="4" fill="#B8FF4A" opacity="0.25" />

      {/* Sparkles */}
      <g opacity="0.7">
        <line x1="328" y1="140" x2="328" y2="154" stroke="#B8FF4A" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="321" y1="147" x2="335" y2="147" stroke="#B8FF4A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g opacity="0.5">
        <line x1="108" y1="238" x2="108" y2="248" stroke="#B8FF4A" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="103" y1="243" x2="113" y2="243" stroke="#B8FF4A" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <circle cx="340" cy="240" r="3" fill="#B8FF4A" opacity="0.3" />
      <circle cx="95" cy="300" r="2" fill="#B8FF4A" opacity="0.35" />
    </svg>
  );
}

export default function HeroBanner() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-dark pt-16 md:pt-20 overflow-hidden relative"
      aria-label="Hero section"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 right-1/3 w-[600px] h-[600px] -translate-y-1/2 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(184,255,74,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-16 md:py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="order-2 lg:order-1">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 border border-lime/20 bg-lime/5 text-lime px-4 py-2 rounded-full text-sm font-body font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-lime glow-pulse" />
              🌿 Fresh Plants, Delivered Daily
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-6">
              Bring Nature{' '}
              <span className="text-gradient italic">Inside</span>
              <br />Your Home
            </h1>

            <p className="font-body text-text-secondary text-base md:text-lg leading-relaxed mb-10 max-w-lg">
              Discover our handpicked collection of premium indoor and outdoor plants.
              Transform your living space with the beauty and serenity of nature.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <Button href="#trending" variant="primary">
                Shop Now
              </Button>
              <Button href="#about" variant="outline">
                Explore Collection
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-10 pt-8 border-t border-white/5">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                  <p className="font-body text-xs text-text-secondary mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Illustration */}
          <div className="order-1 lg:order-2 flex justify-center items-center relative">
            {/* Glow blob */}
            <div
              className="absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(184,255,74,0.12) 0%, transparent 70%)' }}
            />
            {/* Spinning ring */}
            <div
              className="absolute w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full border border-dashed border-lime/15 animate-[spin_30s_linear_infinite]"
            />
            <div
              className="absolute w-[240px] h-[240px] md:w-[300px] md:h-[300px] rounded-full border border-lime/8 animate-[spin_20s_linear_infinite_reverse]"
            />

            <div className="relative w-[260px] h-[320px] md:w-[340px] md:h-[420px] float-anim">
              <PlantIllustration />
            </div>

            {/* Floating badge */}
            <div className="absolute top-4 right-4 md:right-0 bg-surface border border-white/8 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-card">
              <div className="w-10 h-10 bg-lime/10 rounded-xl flex items-center justify-center text-xl">🌱</div>
              <div>
                <p className="font-body text-xs text-text-secondary">Best Seller</p>
                <p className="font-display text-sm font-semibold text-white">Monstera Deliciosa</p>
              </div>
            </div>

            {/* Floating price tag */}
            <div className="absolute bottom-8 left-0 md:-left-4 bg-surface border border-white/8 rounded-2xl px-4 py-3 shadow-card">
              <p className="font-body text-xs text-text-secondary mb-1">Starting from</p>
              <p className="font-display text-lg font-bold text-lime">$12.99</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
