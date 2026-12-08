export default function Hero() {
  return (
    <section id="topo" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Pet shop de bairro — São Paulo</p>
          <h1>
            Seu pet cuidado com carinho, <span>perto de casa.</span>
          </h1>
          <p className="hero__text">
            Banho e tosa, veterinário, rações e acessórios — tudo em um só
            lugar, com agendamento online e entrega no bairro.
          </p>
          <div className="hero__actions">
            <a href="#contato" className="btn btn--primary">
              Agendar horário
            </a>
            <a href="#planos" className="btn btn--ghost">
              Ver planos
            </a>
          </div>
          <ul className="hero__stats">
            <li>
              <strong>+2.400</strong>
              <span>pets atendidos</span>
            </li>
            <li>
              <strong>4,9 ★</strong>
              <span>avaliação média</span>
            </li>
            <li>
              <strong>6 anos</strong>
              <span>de bairro</span>
            </li>
          </ul>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="hero__card">
            <span className="hero__emoji">🐶</span>
            <p>Thor, cliente desde 2021</p>
          </div>
          <div className="hero__card hero__card--small">
            <span className="hero__emoji">🐱</span>
            <p>Mel, cliente desde 2022</p>
          </div>
        </div>
      </div>
    </section>
  );
}
