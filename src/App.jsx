import { useState } from 'react'
import './App.css'

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Lena's Place</h1>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#venues">Venues</a></li>
            <li><a href="#membership">Membership</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Lena's Place</h2>
          <p>Lake City's premier AI karaoke venue. An exclusive 25+ sophisticated atmosphere where music, community, and entertainment come together.</p>
          <p style={{fontSize: '1.1rem', marginBottom: '2.5rem', fontWeight: 300}}>Experience elegance with stunning red floors and dramatic diagonal wood walls throughout our event space, lounge, and outdoor venue.</p>
          <button className="cta-button">Explore Now</button>
        </div>
      </section>

      {/* Venues Section */}
      <section id="venues" className="venues">
        <h2>Our Spaces</h2>
        <div className="venue-grid">
          <div className="venue-card">
            <div className="venue-icon">🎤</div>
            <h3>Event Space</h3>
            <p>State-of-the-art karaoke with AI technology. Perfect for parties, corporate events, and celebrations.</p>
            <p className="capacity">Capacity: 150 guests</p>
          </div>
          <div className="venue-card">
            <div className="venue-icon">🍸</div>
            <h3>Lounge</h3>
            <p>Sophisticated lounge with premium drinks and comfortable seating. Featuring our signature red floors and diagonal wood walls.</p>
            <p className="capacity">Capacity: 75 guests</p>
          </div>
          <div className="venue-card">
            <div className="venue-icon">🌙</div>
            <h3>Outdoor Venue</h3>
            <p>Beautiful 2-acre outdoor space for concerts, festivals, and outdoor celebrations under the stars.</p>
            <p className="capacity">Capacity: 500+ guests</p>
          </div>
          <div className="venue-card">
            <div className="venue-icon">🤝</div>
            <h3>Venue 215</h3>
            <p>Dedicated space for business meetings, community partnerships, and corporate gatherings. Perfect for networking and professional events.</p>
            <p className="capacity">Capacity: 215 guests</p>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="membership">
        <h2>Membership Tiers</h2>
        <div className="membership-grid">
          <div className="membership-card">
            <h3>Community</h3>
            <p className="price">Free</p>
            <ul className="features">
              <li>✓ Access to public events</li>
              <li>✓ Member discounts</li>
              <li>✓ Newsletter</li>
            </ul>
            <button className="membership-button">Join Free</button>
          </div>
          <div className="membership-card featured">
            <h3>VIP</h3>
            <p className="price">$50 / 6 months</p>
            <ul className="features">
              <li>✓ All Community benefits</li>
              <li>✓ Priority booking</li>
              <li>✓ 20% venue discount</li>
              <li>✓ Exclusive events</li>
            </ul>
            <button className="membership-button">Get VIP</button>
          </div>
          <div className="membership-card">
            <h3>Elite</h3>
            <p className="price">$120 / year</p>
            <ul className="features">
              <li>✓ All VIP benefits</li>
              <li>✓ 30% venue discount</li>
              <li>✓ Private events access</li>
              <li>✓ Concierge service</li>
            </ul>
            <button className="membership-button">Get Elite</button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="events">
        <h2>Upcoming Events</h2>
        <div className="events-list">
          <div className="event-card">
            <h4>AI Karaoke Night</h4>
            <p>📅 November 23, 2025 | 8:00 PM</p>
            <p>🎤 Event Space</p>
            <p>Join us for an amazing night of AI-powered karaoke with special prizes!</p>
            <button className="event-button">Get Tickets</button>
          </div>
          <div className="event-card">
            <h4>Weekend Lounge Party</h4>
            <p>📅 November 29, 2025 | 9:00 PM</p>
            <p>🍸 Lounge</p>
            <p>Enjoy premium drinks and live music in our sophisticated lounge.</p>
            <button className="event-button">Reserve Now</button>
          </div>
          <div className="event-card">
            <h4>Outdoor Festival</h4>
            <p>📅 December 6, 2025 | 5:00 PM</p>
            <p>🌙 Outdoor Venue</p>
            <p>Multi-hour festival with food, drinks, and entertainment on our 2-acre grounds.</p>
            <button className="event-button">Get Tickets</button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h2>Stay Updated</h2>
        <p>Subscribe to our newsletter for exclusive offers and event announcements</p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            required
          />
          <button type="submit" className="subscribe-button">Subscribe</button>
        </form>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Get In Touch</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p><strong>Address:</strong> [Your Address]</p>
            <p><strong>Phone:</strong> (555) 123-4567</p>
            <p><strong>Email:</strong> info@lenasplace.com</p>
            <p><strong>Hours:</strong> Tue-Sun 5PM-2AM</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit" className="submit-button">Send Message</button>
            {submitted && <p className="success-message">✓ Message sent successfully!</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Lena's Place. All rights reserved.</p>
        <p>Premium Event Space | Lounge | Outdoor Venue</p>
      </footer>
    </div>
  )
}
