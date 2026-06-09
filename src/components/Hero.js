import React from 'react';
import './Hero.css';

const teamImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', alt: 'Team member 1', pos: 'pos1' },
  { id: 2, src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face', alt: 'Team member 2', pos: 'pos2' },
  { id: 3, src: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face', alt: 'Team member 3', pos: 'pos3' },
  { id: 4, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', alt: 'Team member 4', pos: 'pos4' },
  { id: 5, src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', alt: 'Team member 5', pos: 'pos5' },
  { id: 6, src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face', alt: 'Team member 6', pos: 'pos6' },
];

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Decorative blobs */}
      <div className="hero__blob hero__blob--squiggle" aria-hidden="true">
        <svg viewBox="0 0 80 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40 10 C10 40, 70 80, 40 120 C10 160, 70 180, 40 200" stroke="#e8604a" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="hero__blob hero__blob--purple" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
          The <span className="hero__highlight hero__highlight--underline">thinkers</span> and
          <br />doers were <span className="hero__highlight hero__highlight--pink">changing</span>
          <br />the <span className="hero__highlight hero__highlight--green">status</span> Quo with
        </h1>

        <p className="hero__subtitle">
          We are a team of strategists, designers communicators, researchers, Togsether,
          <br />we belive that progress only hhappens when you refuse to play things safe.
        </p>
      </div>

      {/* Floating team images */}
      <div className="hero__team" aria-label="Team members">
        {teamImages.map(member => (
          <div key={member.id} className={`hero__avatar hero__avatar--${member.pos}`}>
            <img src={member.src} alt={member.alt} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
