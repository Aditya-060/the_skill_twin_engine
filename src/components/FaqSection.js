import { useState } from 'react';

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How does the job matching work?",
      answer: "Our AI engine analyzes your skills, experience, and preferences to match you with relevant job opportunities."
    },
    {
      question: "Can I track my skill development?",
      answer: "Yes, our platform provides detailed analytics and progress tracking for all your skills."
    },
    {
      question: "Are there educational resources available?",
      answer: "We offer a wide range of courses, tutorials, and learning materials tailored to your career goals."
    },
    {
      question: "How do I get started?",
      answer: "Simply create an account, complete your profile, and our system will start recommending opportunities for you."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className={`faq-question ${openIndex === index ? 'active' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                {faq.question}
                <span className={`faq-icon ${openIndex === index ? 'rotate' : ''}`}>+</span>
              </button>
              <div 
                className={`faq-answer ${openIndex === index ? 'show' : ''}`}
                style={{ 
                  maxHeight: openIndex === index ? '200px' : '0',
                  opacity: openIndex === index ? '1' : '0'
                }}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;