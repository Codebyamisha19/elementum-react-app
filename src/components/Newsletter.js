import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="newsletter">
      <div className="newsletter__container">
        {/* Decorative purple shape */}
        <div className="newsletter__purple" aria-hidden="true" />

        <h2 className="newsletter__title">
          Subscribe to
          <br />our newsletter
        </h2>
        <p className="newsletter__subtitle">
          To make your stay special and even more memorable
        </p>

        {submitted ? (
          <div className="newsletter__success">
            🎉 Thank you for subscribing!
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit}>
            <button type="submit" className="newsletter__btn">
              Subscribe Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
