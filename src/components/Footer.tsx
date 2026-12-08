export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__logo">🐾 AuAu Pet</p>
          <p>
            Pet shop de bairro — banho e tosa, veterinário, rações e
            acessórios.
          </p>
        </div>
        <div>
          <h3>Horários</h3>
          <p>Segunda a sexta: 8h às 19h</p>
          <p>Sábado: 8h às 14h</p>
          <p>Domingo: fechado</p>
        </div>
        <div>
          <h3>Contato</h3>
          <p>Rua das Flores, 123 — São Paulo/SP</p>
          <p>(11) 99999-9999</p>
          <p>contato@auaupet.com.br</p>
        </div>
      </div>
      <p className="footer__legal">
        © {new Date().getFullYear()} AuAu Pet — Projeto demonstrativo de
        portfólio. Dados fictícios.
      </p>
    </footer>
  );
}
