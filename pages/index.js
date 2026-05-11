import Head from 'next/head';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import PlantCard from '../components/PlantCard';
import SectionTitle from '../components/SectionTitle';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import Footer from '../components/Footer';

const TRENDING_PLANTS = [
  { id: 1, name: 'Monstera Deliciosa', price: 29.99, originalPrice: 39.99, category: 'Tropical', plantType: 'monstera', color: '#B8FF4A', badge: 'Trending', rating: 4.8, reviewCount: 234, bgColor: '#111811' },
  { id: 2, name: 'Snake Plant', price: 19.99, originalPrice: null, category: 'Air Purifier', plantType: 'snake', color: '#B8FF4A', badge: 'Best Seller', rating: 4.9, reviewCount: 412, bgColor: '#111811' },
  { id: 3, name: 'Golden Pothos', price: 14.99, originalPrice: 18.99, category: 'Hanging Plant', plantType: 'pothos', color: '#B8FF4A', badge: null, rating: 4.7, reviewCount: 186, bgColor: '#111811' },
  { id: 4, name: 'Boston Fern', price: 22.99, originalPrice: null, category: 'Ferns', plantType: 'fern', color: '#B8FF4A', badge: 'New', rating: 4.6, reviewCount: 98, bgColor: '#111811' },
];

const TOP_SELLING_PLANTS = [
  { id: 5, name: 'Fiddle Leaf Fig', price: 49.99, originalPrice: 65.00, category: 'Statement Plant', plantType: 'palm', color: '#B8FF4A', badge: 'Hot', rating: 4.5, reviewCount: 321, bgColor: '#111811' },
  { id: 6, name: 'Barrel Cactus', price: 12.99, originalPrice: null, category: 'Succulent', plantType: 'cactus', color: '#B8FF4A', badge: null, rating: 4.4, reviewCount: 167, bgColor: '#111811' },
  { id: 7, name: 'Peace Lily', price: 24.99, originalPrice: 29.99, category: 'Flowering Plant', plantType: 'pothos', color: '#B8FF4A', badge: 'Sale', rating: 4.8, reviewCount: 289, bgColor: '#111811' },
  { id: 8, name: 'Areca Palm', price: 54.99, originalPrice: null, category: 'Large Plant', plantType: 'palm', color: '#B8FF4A', badge: 'Popular', rating: 4.7, reviewCount: 203, bgColor: '#111811' },
  { id: 9, name: 'ZZ Plant', price: 27.99, originalPrice: 35.00, category: 'Low Maintenance', plantType: 'snake', color: '#B8FF4A', badge: null, rating: 4.9, reviewCount: 445, bgColor: '#111811' },
  { id: 10, name: 'Spider Plant', price: 9.99, originalPrice: null, category: 'Beginner Friendly', plantType: 'fern', color: '#B8FF4A', badge: 'Easy Care', rating: 4.6, reviewCount: 312, bgColor: '#111811' },
  { id: 11, name: 'Bird of Paradise', price: 79.99, originalPrice: 99.99, category: 'Exotic', plantType: 'palm', color: '#B8FF4A', badge: 'Rare', rating: 4.8, reviewCount: 127, bgColor: '#111811' },
  { id: 12, name: 'Aloe Vera', price: 11.99, originalPrice: null, category: 'Medicinal', plantType: 'cactus', color: '#B8FF4A', badge: null, rating: 4.7, reviewCount: 528, bgColor: '#111811' },
];

const REVIEWS = [
  { id: 1, name: 'Sarah Mitchell', role: 'Interior Designer', review: "PlantCo transformed my apartment! The Monstera I ordered arrived healthy and lush. Their care guide made it super easy to maintain. I've already ordered three more plants!", rating: 5, avatarColor: '#7B5EA7', featured: true },
  { id: 2, name: 'James Rodriguez', role: 'Plant Enthusiast', review: "Outstanding quality and fast shipping. My Snake Plant is thriving after just two weeks. Packaging was exceptional — zero damage. Highly recommended!", rating: 5, avatarColor: '#2196F3', featured: false },
  { id: 3, name: 'Priya Sharma', role: 'Home Gardener', review: "I love how PlantCo curates their collection. Found rare plants I couldn't source locally. Customer support was incredibly helpful when I had questions.", rating: 4, avatarColor: '#E91E63', featured: false },
  { id: 4, name: 'David Chen', role: 'Office Manager', review: "Ordered a dozen plants for our office renovation. The team selection was perfect. Colleagues love the new green space. Our productivity has noticeably improved!", rating: 5, avatarColor: '#FF5722', featured: false },
];

function O2PlantSVG() {
  return (
    <svg viewBox="0 0 360 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="180" cy="200" r="130" fill="rgba(184,255,74,0.05)" />
      <path d="M180 330 Q110 270 100 180 Q145 230 175 310 Q177 320 180 330Z" fill="rgba(184,255,74,0.85)" />
      <path d="M180 330 Q255 265 268 175 Q225 228 186 310 Q183 320 180 330Z" fill="rgba(184,255,74,0.75)" />
      <path d="M180 300 Q135 250 130 175 Q158 220 176 292Z" fill="rgba(184,255,74,0.6)" />
      <path d="M180 295 Q228 243 234 168 Q208 215 184 288Z" fill="rgba(184,255,74,0.55)" />
      <path d="M180 260 Q180 200 182 150 Q182 200 180 260Z" fill="rgba(184,255,74,0.4)" />
      <line x1="180" y1="330" x2="180" y2="360" stroke="rgba(184,255,74,0.6)" strokeWidth="4" strokeLinecap="round" />
      <path d="M145 360 Q140 390 165 395 H195 Q220 390 215 360Z" fill="rgba(184,255,74,0.2)" />
      <path d="M138 352 H222 Q222 364 215 360 H145 Q138 364 138 352Z" fill="rgba(184,255,74,0.3)" />
      <rect x="50" y="130" width="64" height="32" rx="16" fill="rgba(184,255,74,0.15)" />
      <text x="82" y="151" textAnchor="middle" fill="#B8FF4A" fontSize="14" fontWeight="bold">O₂</text>
      <circle cx="290" cy="160" r="8" fill="rgba(184,255,74,0.15)" />
      <circle cx="310" cy="120" r="5" fill="rgba(184,255,74,0.1)" />
      <circle cx="270" cy="110" r="6" fill="rgba(184,255,74,0.12)" />
      <circle cx="80" cy="200" r="6" fill="rgba(184,255,74,0.1)" />
      <circle cx="60" cy="240" r="4" fill="rgba(184,255,74,0.08)" />
    </svg>
  );
}

function TrendingSection() {
  return (
    <section id="trending" className="py-20 md:py-28 bg-dark relative" aria-labelledby="trending-title">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionTitle
            id="trending-title"
            tag="What's Hot"
            title={<>Trending <span className="text-gradient">Plants</span> This Week</>}
            subtitle="Hand-selected plants loved by our community. Fresh stock updated every week."
          />
          <Button href="#top-selling" variant="outline" className="flex-shrink-0 self-start md:self-auto">
            View All Plants
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {TRENDING_PLANTS.map((plant) => (
            <PlantCard key={plant.id} {...plant} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutBanner() {
  const features = [
    { icon: '🚚', title: 'Free Delivery', desc: 'On orders over $50' },
    { icon: '🌱', title: 'Healthy Guarantee', desc: '14-day plant guarantee' },
    { icon: '♻️', title: 'Eco Packaging', desc: '100% sustainable materials' },
    { icon: '💬', title: 'Expert Support', desc: '7-day plant care hotline' },
  ];

  return (
    <section id="about" className="py-12 bg-surface border-y border-white/5" aria-label="Why choose PlantCo">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f) => (
            <div key={f.title} className="flex flex-col md:flex-row items-start md:items-center gap-3">
              <div className="w-10 h-10 bg-lime/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                {f.icon}
              </div>
              <div>
                <p className="font-body font-semibold text-sm text-white">{f.title}</p>
                <p className="font-body text-xs text-text-secondary mt-0.5">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopSellingSection() {
  return (
    <section id="top-selling" className="py-20 md:py-28 bg-surface relative" aria-labelledby="top-selling-title">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionTitle
            id="top-selling-title"
            tag="Our Collection"
            title={<>Top Selling <span className="text-gradient">Plants</span></>}
            subtitle="Premium plants trusted by thousands of happy customers across the country."
          />
          <div className="flex gap-2 flex-shrink-0 self-start md:self-auto flex-wrap">
            {['All', 'Indoor', 'Outdoor', 'Rare'].map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-1.5 rounded-full font-body text-sm transition-all duration-200 focus:outline-none border ${
                  i === 0
                    ? 'bg-lime text-dark border-lime font-semibold'
                    : 'bg-transparent text-text-secondary border-white/10 hover:border-lime/30 hover:text-lime'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {TOP_SELLING_PLANTS.map((plant) => (
            <PlantCard key={plant.id} {...plant} />
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button href="#" variant="outline">
            Load More Plants
          </Button>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-dark relative" aria-labelledby="reviews-title">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 relative z-10">
        <div className="text-center mb-12">
          <SectionTitle
            id="reviews-title"
            tag="Testimonials"
            title={<>What Our Customers <span className="text-gradient">Say</span></>}
            subtitle="Join thousands of plant lovers who trust PlantCo for their green journey."
            centered
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {REVIEWS.map((review) => (
            <TestimonialCard key={review.id} {...review} />
          ))}
        </div>

        {/* Rating summary */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 bg-surface border border-white/5 rounded-2xl p-8">
          <div className="text-center">
            <p className="font-display text-5xl font-bold text-lime">4.8</p>
            <div className="flex gap-1 justify-center mt-2">
              {[1,2,3,4,5].map(s => (
                <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="star-filled">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p className="font-body text-xs text-text-secondary mt-1">Overall Rating</p>
          </div>
          <div className="w-px h-16 bg-white/5 hidden md:block" />
          {[
            { label: 'Product Quality', pct: 96 },
            { label: 'Delivery Speed', pct: 92 },
            { label: 'Customer Service', pct: 98 },
          ].map((item) => (
            <div key={item.label} className="w-full md:w-48">
              <div className="flex justify-between mb-2">
                <span className="font-body text-xs text-text-secondary">{item.label}</span>
                <span className="font-body text-xs font-semibold text-lime">{item.pct}%</span>
              </div>
              <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-lime rounded-full"
                  style={{ width: `${item.pct}%` }}
                  role="progressbar"
                  aria-valuenow={item.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function O2PlantSection() {
  const benefits = [
    'Removes up to 87% of air toxins in 24 hours',
    'Increases humidity, reducing dry skin & respiratory issues',
    'Proven to reduce stress and improve focus',
    'Works day & night, unlike most plants',
  ];

  return (
    <section id="o2" className="py-20 md:py-28 bg-surface-2 overflow-hidden border-y border-white/5" aria-labelledby="o2-title">
      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: illustration */}
          <div className="flex justify-center relative order-2 lg:order-1">
            <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-lime/10 animate-[spin_25s_linear_infinite]" />
            <div className="absolute w-48 h-48 md:w-60 md:h-60 rounded-full border border-lime/8 animate-[spin_18s_linear_infinite_reverse]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full" style={{ background: 'radial-gradient(circle, rgba(184,255,74,0.08) 0%, transparent 70%)' }} />
            </div>
            <div className="relative w-56 h-72 md:w-72 md:h-80 float-anim">
              <O2PlantSVG />
            </div>
          </div>

          {/* Right: content */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 text-lime/60 text-xs font-body font-semibold tracking-widest uppercase mb-6">
              <span className="w-8 h-px bg-lime/30 rounded-full" />
              Special Collection
              <span className="w-8 h-px bg-lime/30 rounded-full" />
            </span>

            <h2 id="o2-title" className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              O₂ Plants —{' '}
              <span className="text-gradient italic">Breathe Cleaner Air</span>
            </h2>

            <p className="font-body text-text-secondary text-base leading-relaxed mb-8 max-w-lg">
              Our specially curated O₂ plant collection features the world's most efficient air-purifying plants.
              Backed by NASA research, these plants actively clean toxins from your indoor air around the clock.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-lime/15 border border-lime/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="#B8FF4A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="font-body text-sm text-text-secondary leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <Button href="#top-selling" variant="primary">
                Shop O₂ Collection
              </Button>
              <a
                href="#"
                className="flex items-center gap-2 text-text-secondary font-body text-sm hover:text-lime transition-colors duration-200 py-3"
              >
                Learn More
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>PlantCo — Premium Plants for Your Home</title>
        <meta name="description" content="Discover handpicked premium indoor and outdoor plants. Transform your space with PlantCo's curated plant collection, delivered fresh to your door." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌿</text></svg>" />
      </Head>

      <Navbar />

      <main>
        <HeroBanner />
        <AboutBanner />
        <TrendingSection />
        <TopSellingSection />
        <ReviewsSection />
        <O2PlantSection />
      </main>

      <Footer />
    </>
  );
}
