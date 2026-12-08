import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section">
      <div className="container">
        <h2 className="section__title">Quem confia, recomenda</h2>
        <p className="section__subtitle">
          Depoimentos de tutores do bairro.
        </p>
        <div className="grid grid--3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.author} className="card testimonial">
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.author}</strong>
                <span>{testimonial.pet}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
