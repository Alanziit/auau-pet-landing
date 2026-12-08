import { services } from '../data';

export default function Services() {
  return (
    <section id="servicos" className="section">
      <div className="container">
        <h2 className="section__title">O que a gente faz</h2>
        <p className="section__subtitle">
          Tudo o que seu pet precisa, sem sair do bairro.
        </p>
        <div className="grid grid--4">
          {services.map((service) => (
            <article key={service.title} className="card">
              <span className="card__icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
