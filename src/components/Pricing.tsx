import { plans } from '../data';

export default function Pricing() {
  return (
    <section id="planos" className="section section--alt">
      <div className="container">
        <h2 className="section__title">Planos mensais</h2>
        <p className="section__subtitle">
          Sem fidelidade: cancele quando quiser. Pagamento no Pix, cartão ou
          dinheiro.
        </p>
        <div className="grid grid--3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`plan ${plan.highlighted ? 'plan--highlighted' : ''}`}
            >
              {plan.highlighted && <span className="plan__badge">Mais escolhido</span>}
              <h3>{plan.name}</h3>
              <p className="plan__price">
                {plan.price}
                <span>{plan.period}</span>
              </p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>
              <a href="#contato" className="btn btn--primary plan__cta">
                Quero esse plano
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
