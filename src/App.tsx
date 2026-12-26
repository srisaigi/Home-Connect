import { useState } from 'react'

const services = [
  { name: 'Bathroom Cleaning', icon: '🚿', price: 299, tag: 'Popular' },
  { name: 'Kitchen Cleaning', icon: '🍳', price: 499, tag: 'Deep clean' },
  { name: 'Full Home Cleaning', icon: '🏠', price: 899, tag: 'Save 15%' },
  { name: 'Plumbing', icon: '🔧', price: 249, tag: 'From 30 min' },
  { name: 'Electrical', icon: '💡', price: 249, tag: 'Verified pros' },
  { name: 'AC & Appliance', icon: '❄️', price: 399, tag: 'All brands' },
  { name: 'Laundry & Ironing', icon: '👕', price: 199, tag: 'Per hour' },
  { name: 'Furniture Assembly', icon: '🪑', price: 349, tag: 'Expert care' },
]

const faqs = [
  ['How quickly can a professional arrive?', 'You can see live availability after selecting your locality. Instant bookings are typically available within 60 minutes.'],
  ['Are professionals verified?', 'Professionals complete identity, skill and locality verification before they can accept bookings.'],
  ['Can I book more than one service?', 'Yes. Add compatible services to your booking and choose the total time or request a custom quote.'],
  ['How is pricing decided?', 'The final price is shown before booking. Any extra work requires your approval before the professional begins.'],
]

function App() {
  const [location, setLocation] = useState('Madhurawada, Visakhapatnam')
  const [locationOpen, setLocationOpen] = useState(false)
  const [cart, setCart] = useState<string[]>([])
  const [bookingMode, setBookingMode] = useState('Instant')
  const [openFaq, setOpenFaq] = useState(0)
  const [mobileMenu, setMobileMenu] = useState(false)

  const addService = (name: string) => {
    setCart((current) => current.includes(name) ? current : [...current, name])
  }

  return (
    <div>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="HomeConnect home">
            <span className="brand-mark">HC</span>
            <span>Home<span>Connect</span></span>
          </a>
          <button className="location-pill" onClick={() => setLocationOpen(true)}>
            <span>📍</span><span>{location}</span><b>⌄</b>
          </button>
          <button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">☰</button>
          <div className={`nav-links ${mobileMenu ? 'open' : ''}`}>
            <a href="#services">Services</a><a href="#why">Why us</a><a href="#how">How it works</a>
            <a href="#faq">FAQs</a><button className="login-button">Log in</button>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-pattern"></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span>●</span> Trusted professionals near you</div>
              <h1>Trusted help.<br/><em>Right at your door.</em></h1>
              <p>Verified local professionals for cleaning, repairs and everyday home care — available exactly when you need them.</p>
              <div className="search-box">
                <span className="search-icon">⌕</span>
                <input aria-label="Search services" placeholder="What does your home need?" />
                <button onClick={() => document.querySelector('#services')?.scrollIntoView({behavior:'smooth'})}>Find help</button>
              </div>
              <div className="trust-row"><span>★ 4.8 customer rating</span><i></i><span>✓ Background-verified</span></div>
            </div>

            <div className="booking-card">
              <div className="mini-header"><span>Book a service</span><span className="live-dot">● Live in Vizag</span></div>
              <div className="booking-tabs">
                {['Instant','Scheduled','Recurring'].map((tab) => (
                  <button key={tab} className={bookingMode === tab ? 'active' : ''} onClick={() => setBookingMode(tab)}>{tab}</button>
                ))}
              </div>
              <div className="booking-location"><span>📍</span><div><small>Service at</small><strong>{location}</strong></div><button onClick={() => setLocationOpen(true)}>Change</button></div>
              <div className="availability"><span className="availability-icon">✓</span><div><strong>Professionals available</strong><small>Next slot: 10:30 AM today</small></div></div>
              <button className="primary-book" onClick={() => document.querySelector('#services')?.scrollIntoView({behavior:'smooth'})}>Choose a service <span>→</span></button>
            </div>
          </div>
        </section>

        <section className="stats container" aria-label="HomeConnect statistics">
          <div><strong>500K+</strong><span>homes helped</span></div><div><strong>10K+</strong><span>verified professionals</span></div>
          <div><strong>11</strong><span>cities & growing</span></div><div><strong>4.8/5</strong><span>average rating</span></div>
        </section>

        <section className="section container" id="services">
          <div className="section-heading"><div><span className="kicker">SERVICES FOR EVERY HOME</span><h2>What does your home need?</h2></div><a href="#services">View all services →</a></div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.name}>
                <div className="service-icon">{service.icon}</div>
                <span className="service-tag">{service.tag}</span>
                <h3>{service.name}</h3>
                <p>Starting at <strong>₹{service.price}</strong></p>
                <button onClick={() => addService(service.name)}>Add <span>+</span></button>
              </article>
            ))}
          </div>
        </section>

        <section className="why-section" id="why">
          <div className="container why-grid">
            <div className="why-copy"><span className="kicker">WHY HOMECONNECT</span><h2>No more calling around.<br/>Just trusted help.</h2><p>We combine local knowledge with a reliable digital workflow, so every booking is transparent, trackable and designed to be fulfilled.</p>
              <div className="feature-list"><div><span>✓</span><p><strong>Locality-first availability</strong><small>Only see services genuinely available near you.</small></p></div><div><span>✓</span><p><strong>Verified professionals</strong><small>Identity and skill-checked before approval.</small></p></div><div><span>✓</span><p><strong>Clear, upfront pricing</strong><small>Know the charge before work begins.</small></p></div></div>
            </div>
            <div className="why-art"><div className="sun"></div><div className="house"><div className="roof"></div><div className="window"></div><div className="door"></div></div><div className="professional">🧑🏽‍🔧</div><div className="plant">🌿</div><div className="verified-badge">✓<strong>Verified</strong></div></div>
          </div>
        </section>

        <section className="section container" id="how">
          <div className="center-heading"><span className="kicker">SIMPLE FROM START TO FINISH</span><h2>Three steps to a happier home</h2></div>
          <div className="steps">
            <article><div className="step-number">1</div><div className="step-visual">📍</div><h3>Choose your locality</h3><p>See which services and professionals are available in your exact area.</p></article>
            <article><div className="step-number">2</div><div className="step-visual">🛒</div><h3>Pick and schedule</h3><p>Choose one or several services, then select instant, later or recurring.</p></article>
            <article><div className="step-number">3</div><div className="step-visual">✨</div><h3>Track and relax</h3><p>Follow your professional from acceptance to arrival and completion.</p></article>
          </div>
        </section>

        <section className="innovation container">
          <div className="innovation-copy"><span className="kicker">SMARTER LOCAL SERVICES</span><h2>Built for the way India lives</h2><p>Useful innovations for real neighbourhood needs — from Telugu voice help to neighbourhood group bookings.</p></div>
          <div className="innovation-grid"><article><span>🗣️</span><h3>Telugu voice help</h3><p>Describe a problem naturally and find the right service.</p></article><article><span>🏘️</span><h3>Neighbourhood booking</h3><p>Coordinate nearby homes for better group slots and pricing.</p></article><article><span>📸</span><h3>Photo-based requests</h3><p>Share issue photos so professionals arrive better prepared.</p></article><article><span>📅</span><h3>Maintenance history</h3><p>Keep service records and receive timely maintenance reminders.</p></article></div>
        </section>

        <section className="testimonial-section">
          <div className="container"><div className="center-heading light"><span className="kicker">LOVED BY LOCAL HOMES</span><h2>Help that feels like family</h2></div><div className="testimonials"><blockquote><div className="stars">★★★★★</div><p>“The professional arrived exactly on time and explained every step. My bathroom has never looked this clean.”</p><footer><span>KS</span><div><strong>Kavya S.</strong><small>Madhurawada, Vizag</small></div></footer></blockquote><blockquote><div className="stars">★★★★★</div><p>“I booked a plumber for a leaking kitchen tap. The app showed a clear price and the issue was fixed in 30 minutes.”</p><footer><span>RM</span><div><strong>Rohit M.</strong><small>Dwaraka Nagar, Vizag</small></div></footer></blockquote></div></div>
        </section>

        <section className="section faq-section container" id="faq"><div><span className="kicker">QUESTIONS, ANSWERED</span><h2>Frequently asked questions</h2></div><div className="faq-list">{faqs.map(([question, answer], index) => <article key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><b>{openFaq === index ? '−' : '+'}</b></button>{openFaq === index && <p>{answer}</p>}</article>)}</div></section>

        <section className="cta container"><div><span className="kicker">READY WHEN YOU ARE</span><h2>Bring trusted help home.</h2><p>Choose a service and find a verified professional in your locality.</p></div><button onClick={() => document.querySelector('#services')?.scrollIntoView({behavior:'smooth'})}>Explore services <span>→</span></button></section>
      </main>

      <footer><div className="container footer-grid"><div><a className="brand footer-brand" href="#top"><span className="brand-mark">HC</span><span>Home<span>Connect</span></span></a><p>Trusted Help.<br/>Every Home. Every Neighbourhood.</p></div><div><strong>Services</strong><a href="#services">Cleaning</a><a href="#services">Plumbing</a><a href="#services">Electrical</a><a href="#services">Appliance repair</a></div><div><strong>Company</strong><a href="#why">Why us</a><a href="#how">How it works</a><a href="#faq">FAQs</a><a href="#top">Become a professional</a></div><div><strong>Contact</strong><a href="mailto:help@homeconnect.in">help@homeconnect.in</a><a href="tel:+918000000000">+91 80000 00000</a><span>Visakhapatnam, Andhra Pradesh</span></div></div><div className="container copyright">© 2026 HomeConnect. All rights reserved. <span>Privacy · Terms</span></div></footer>

      {locationOpen && <div className="modal-backdrop" onClick={() => setLocationOpen(false)}><div className="location-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setLocationOpen(false)}>×</button><span className="kicker">SELECT YOUR AREA</span><h2>Where should we serve you?</h2><div className="modal-search">📍<input defaultValue={location} placeholder="Enter locality or PIN code" /></div><small>Popular areas</small><div className="area-list">{['Madhurawada','MVP Colony','Gajuwaka','Dwaraka Nagar','Seethammadhara'].map((area) => <button key={area} onClick={() => {setLocation(`${area}, Visakhapatnam`);setLocationOpen(false)}}>{area}<span>→</span></button>)}</div></div></div>}
      {cart.length > 0 && <div className="cart-bar container"><div><strong>{cart.length} {cart.length === 1 ? 'service' : 'services'} added</strong><span>{cart.join(' · ')}</span></div><button onClick={() => setCart([])}>Continue <span>→</span></button></div>}
    </div>
  )
}

export default App
