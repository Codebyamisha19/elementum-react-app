import React from 'react';
import './Services.css';

const services = [
  {
    id: 1,
    category: 'Office of multiple interest content',
    title: 'Colaborative & partnership',
  },
  {
    id: 2,
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    id: 3,
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="services__container">
        {/* Heading */}
        <div className="services__header">
          <h2 className="services__title">
            What we{' '}
            <span className="services__highlight services__highlight--green">can</span>
            <br />
            <span className="services__underline">offer you!</span>
          </h2>

          {/* Decorative wavy line */}
          <div className="services__wave" aria-hidden="true">
            <svg viewBox="0 0 300 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10 30 C50 5, 90 55, 130 30 C170 5, 210 55, 250 30 C270 18, 285 40, 300 30"
                stroke="#e8604a"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Service list */}
        <div className="services__list">
          {services.map((service) => (
            <div key={service.id} className="services__item">
              <div className="services__item-divider" />
              <div className="services__item-inner">
                <p className="services__category">{service.category}</p>
                <h3 className="services__name">{service.title}</h3>
                <button className="services__arrow" aria-label={`Learn more about ${service.title}`}>
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
          <div className="services__item-divider" />
        </div>
      </div>
    </section>
  );
};

export default Services;
