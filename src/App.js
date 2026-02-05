import './App.css';
import Navigation from './components/Navigation';
import HeroButtons from './components/HeroButtons';
import FeatureCard from './components/FeatureCard';
import TestimonialSlider from './components/TestimonialSlider';

function App() {
  return (
    <div className="App">
      <Navigation />
      
      <header className="landing-header">
        <video autoPlay muted loop playsInline className="video-background">
          <source src="/videos/background.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="video-content">
          <section className="hero-section">
            <div className="hero-container">
              <h1 className="hero-title fade-in-up">Unlock Your Professional Potential</h1>
              <p className="hero-subtitle fade-in-up delay-1">The Skill Twin Engine connects job seekers with opportunities and learning resources to accelerate career growth</p>
              <HeroButtons />
            </div>
          </section>
        </div>
      </header>
      
      <main>
        <section id="features" className="features-section">
          <div className="container">
            <h2 className="section-title">Powerful Features</h2>
            <div className="features-grid">
              <FeatureCard 
                icon="💼" 
                title="Job Matching" 
                description="job recommendations tailored to your skills and experience" 
                className="fade-in-up delay-1"
              />
              <FeatureCard 
                icon="🎓" 
                title="Educational Resources" 
                description="Access to courses, tutorials, and learning materials for skill development" 
                className="fade-in-up delay-2"
              />
              <FeatureCard 
                icon="📊" 
                title="Skill Tracking" 
                description="Monitor your progress and identify areas for improvement" 
                className="fade-in-up delay-3"
              />
            </div>
          </div>
        </section>
        
        <section id="about" className="about-section">
          <div className="container">
            <div className="about-content">
              <div className="about-text">
                <h2 className="section-title">About The Skill Twin Engine</h2>
                <p>We believe that everyone deserves the opportunity to advance their career and develop new skills. Our platform bridges the gap between job seekers and employers, while providing educational resources for continuous learning.</p>
                <p>Our AI-powered engine analyzes your profile, skills, and goals to provide personalized recommendations that align with your career aspirations.</p>
              </div>
              <div className="about-video">
                <video autoPlay muted loop playsInline className="job-video">
                  <source src="/videos/backgroun2.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </section>
        
        <section id="testimonials" className="testimonials-section">
          <div className="container">
            <h2 className="section-title">Success Stories</h2>
            <TestimonialSlider />
          </div>
        </section>
        
        <section id="contact" className="contact-section">
          <div className="container">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-content">
              <div className="contact-info">
                <h3>Contact Us</h3>
                <p>Have questions or want to learn more about our platform?</p>
                <p>Email: info@skillskintwin.com</p>
                <p>Phone: +1 (555) 123-4567</p>
              </div>
              <form className="contact-form">
                <input type="text" placeholder="Your Name" className="form-input" />
                <input type="email" placeholder="Your Email" className="form-input" />
                <textarea placeholder="Your Message" className="form-textarea"></textarea>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-info">
              <h3>The Skill Twin Engine</h3>
              <p>Connecting talent with opportunity through innovative technology</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#testimonials">Testimonials</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-social">
              <h4>Connect With Us</h4>
              <div className="social-icons">
                <div className="social-icon">f</div>
                <div className="social-icon">in</div>
                <div className="social-icon">tw</div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 The Skill Twin Engine. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
