import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="studio">
      <div className="about__container">
        {/* Left block – Tomorrow */}
        <div className="about__block about__block--left">
          <div className="about__text-content">
            <h2 className="about__title">
              <span className="about__highlight about__highlight--underline">Tomorrow</span> should
              <br />be better than today
            </h2>
            <p className="about__body">
              We are a team of strategists, designers communicators, researchers,
              Togsether, we belive that progress only happens when you refuse
              to play things safe.
            </p>
            <a href="#studio" className="about__link">
              Read more <span className="about__link-arrow">›</span>
            </a>
          </div>

          {/* Decorative coral shape */}
          <div className="about__coral" aria-hidden="true" />
          {/* Pink radial blob */}
          <div className="about__pink-blob" aria-hidden="true" />
        </div>

        {/* Right block – circular image */}
        <div className="about__block about__block--right">
          <div className="about__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=600&fit=crop"
              alt="Team collaboration"
              className="about__img"
            />
          </div>
          {/* Triangle decoration */}
          <div className="about__triangle" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom block – See how we can help you progress */}
      <div className="about__container about__container--reverse">
        {/* Left image */}
        <div className="about__block about__block--right">
          <div className="about__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
              alt="Team working"
              className="about__img"
            />
          </div>
          <div className="about__triangle about__triangle--left" aria-hidden="true" />
          <div className="about__triangle about__triangle--left2" aria-hidden="true" />
        </div>

        {/* Right text */}
        <div className="about__block about__block--left about__block--padded">
          <h2 className="about__title about__title--lg">
            See how we can
            <br />help you progress
          </h2>
          <p className="about__body">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a href="#services" className="about__link">
            Read more <span className="about__link-line" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
