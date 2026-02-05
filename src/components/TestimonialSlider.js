import { useState } from 'react';

const TestimonialSlider = () => {
  const testimonials = [
    {
      text: "The Skill Twin Engine helped me land my dream job in just 3 months. The personalized recommendations were spot on!",
      author: "- Jane Smith, Software Engineer"
    },
    {
      text: "As a student, I found the educational resources invaluable for developing practical skills that employers are looking for.",
      author: "- John Doe, Marketing Specialist"
    },
    {
      text: "The platform's skill tracking feature helped me identify gaps in my knowledge and guided my learning journey.",
      author: "- Sarah Johnson, Data Analyst"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="testimonials-slider">
      <div className="testimonials-grid">
        <div className="testimonial-card active">
          <p>"{testimonials[currentIndex].text}"</p>
          <div className="testimonial-author">{testimonials[currentIndex].author}</div>
        </div>
      </div>
      
      <div className="slider-controls">
        <button className="slider-btn prev-btn" onClick={goToPrevious}>‹</button>
        <button className="slider-btn next-btn" onClick={goToNext}>›</button>
      </div>
      
      <div className="slider-indicators">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;