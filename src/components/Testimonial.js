import React, { useState } from 'react';
import './Testimonial.css';

const testimonials = [
  {
    id: 1,
    quote:
      'Elementum delivered the site with in the timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn\'t used, which have also proved to be easy to use and reliable.',
    author: 'John Mitchell',
    role: 'CEO, TechVentures',
  },
];

const sideProfiles = [
  { id: 1, src: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop&crop=face', side: 'left', pos: 'top' },
  { id: 2, src: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face', side: 'left', pos: 'mid' },
  { id: 3, src: 'https://images.unsplash.com/photo-1546961342-ea5f60b193da?w=100&h=100&fit=crop&crop=face', side: 'left', pos: 'bot' },
  { id: 4, src: 'https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=100&h=100&fit=crop&crop=face', side: 'right', pos: 'top' },
  { id: 5, src: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=face', side: 'right', pos: 'mid', large: true },
];

const Testimonial = () => {
  const [active] = useState(0);

  return (
    <section className="testimonial">
      <div className="testimonial__container">
        {/* Left avatars */}
        <div className="testimonial__side testimonial__side--left">
          {sideProfiles.filter(p => p.side === 'left').map(p => (
            <div key={p.id} className={`testimonial__avatar testimonial__avatar--${p.pos}`}>
              <img src={p.src} alt="customer" />
            </div>
          ))}
        </div>

        {/* Center content */}
        <div className="testimonial__center">
          <h2 className="testimonial__heading">
            What our customer
            <br />says <span className="testimonial__underline">About Us</span>
          </h2>

          <div className="testimonial__card">
            <div className="testimonial__quote-mark">"</div>
            <p className="testimonial__text">{testimonials[active].quote}</p>
            <div className="testimonial__quote-mark testimonial__quote-mark--close">"</div>
          </div>
        </div>

        {/* Right avatars */}
        <div className="testimonial__side testimonial__side--right">
          {sideProfiles.filter(p => p.side === 'right').map(p => (
            <div key={p.id} className={`testimonial__avatar testimonial__avatar--${p.pos} ${p.large ? 'testimonial__avatar--large' : ''}`}>
              <img src={p.src} alt="customer" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
