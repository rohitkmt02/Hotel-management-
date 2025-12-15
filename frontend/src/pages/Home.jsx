import React from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import './Home.css'

export default function Home() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 100])

  const features = [
    { title: "Smart Booking", desc: "Seamless, instant booking process with real-time availability.", icon: "�" },
    { title: "Luxury Living", desc: "Experience world-class amenities and comfort in every room.", icon: "✨" },
    { title: "24/7 Support", desc: "Our dedicated concierge team is always at your service.", icon: "🎧" }
  ]

  const featuredRooms = [
    { id: 1, name: "Royal Suite", price: "$450", img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Deluxe Ocean View", price: "$280", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Executive Room", price: "$190", img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80" }
  ]

  return (
    <div className="home-wrapper">
      {/* Parallax Hero Section */}
      <section className="hero-section">
        <motion.div className="hero-bg" style={{ y: y1 }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="hero-badge">New Season, New Luxury</span>
            <h1 className="hero-title">
              Redefine Your <br />
              <span className="text-gradient">Stay Experience</span>
            </h1>
            <p className="hero-subtitle">
              Discover a world where elegance meets comfort. Book your perfect getaway today.
            </p>
            <div className="hero-actions">
              <Link to="/rooms" className="btn-primary">Find a Room</Link>
              <Link to="/about" className="btn-secondary">Learn More</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Stays</h2>
            <p className="section-desc">Handpicked rooms for your ultimate comfort.</p>
          </div>

          <div className="rooms-grid">
            {featuredRooms.map((room, i) => (
              <motion.div
                key={room.id}
                className="room-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="room-img-wrapper">
                  <img src={room.img} alt={room.name} />
                  <div className="price-tag">{room.price} <span className="per-night">/ night</span></div>
                </div>
                <div className="room-info">
                  <h3>{room.name}</h3>
                  <Link to={`/rooms`} className="link-arrow">View Details →</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((f, i) => (
              <motion.div
                key={i}
                className="feature-item"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="icon-box">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready for an unforgettable experience?</h2>
          <p>Join thousands of happy guests who have made HotelManager their home away from home.</p>
          <Link to="/register" className="btn-white">Get Started Now</Link>
        </div>
      </section>
    </div>
  )
}
