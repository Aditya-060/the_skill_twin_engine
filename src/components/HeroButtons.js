import { useState } from 'react';

const HeroButtons = () => {
  const [hoveredButton, setHoveredButton] = useState(null);

  return (
    <div className="hero-buttons">
      <button 
        className={`btn btn-primary ${hoveredButton === 'primary' ? 'hovered' : ''}`}
        onMouseEnter={() => setHoveredButton('primary')}
        onMouseLeave={() => setHoveredButton(null)}
      >
        Get Started
      </button>
      <button 
        className={`btn btn-secondary ${hoveredButton === 'secondary' ? 'hovered' : ''}`}
        onMouseEnter={() => setHoveredButton('secondary')}
        onMouseLeave={() => setHoveredButton(null)}
      >
        Learn More
      </button>
    </div>
  );
};

export default HeroButtons;