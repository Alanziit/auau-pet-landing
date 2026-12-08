import { useState, type ChangeEvent, type FormEvent } from 'react';

interface FormValues {
  name: string;
  phone: string;
  petName: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: '',
  phone: '',
  petName: '',
  service: 'Banho & Tosa',
  message: '',
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome.';
  }
  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) {
    errors.phone = 'Informe um telefone válido com DDD.';
  }
  if (values.petName.trim().length < 2) {
    errors.petName = 'Informe o nome do pet.';
  }
  if (!values.service) {
    errors.service = 'Escolha um serviço.';
  }
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    // Demonstração: nenhum envio real. Em produção, trocar por fetch para a API.
    setSent(true);
  };

  if (sent) {
    return (
      <section id="contato" className="section section--alt">
        <div className="container container--narrow">
          <div className="card success">
            <h2>Pedido recebido! 🐾</h2>
            <p>
              Obrigado, {values.name}! Vamos falar com você no telefone
              informado para confirmar o horário do(a) {values.petName}.
            </p>
            <button className="btn btn--ghost" onClick={() => {
              setValues(initialValues);
              setSent(false);
            }}>
              Fazer outro agendamento
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="section section--alt">
      <div className="container container--narrow">
        <h2 className="section__title">Agende um horário</h2>
        <p className="section__subtitle">
          Preencha o formulário e a gente confirma pelo WhatsApp em até 1 hora
          útil.
        </p>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <label className="form__field">
            Seu nome
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Ex.: Ana Silva"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="form__error">{errors.name}</span>}
          </label>

          <label className="form__field">
            Telefone / WhatsApp
            <input
              type="tel"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              placeholder="(11) 99999-9999"
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <span className="form__error">{errors.phone}</span>}
          </label>

          <label className="form__field">
            Nome do pet
            <input
              type="text"
              name="petName"
              value={values.petName}
              onChange={handleChange}
              placeholder="Ex.: Thor"
              aria-invalid={Boolean(errors.petName)}
            />
            {errors.petName && <span className="form__error">{errors.petName}</span>}
          </label>

          <label className="form__field">
            Serviço
            <select name="service" value={values.service} onChange={handleChange}>
              <option>Banho &amp; Tosa</option>
              <option>Consulta veterinária</option>
              <option>Entrega de ração</option>
              <option>Outro</option>
            </select>
            {errors.service && <span className="form__error">{errors.service}</span>}
          </label>

          <label className="form__field">
            Observações (opcional)
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              rows={3}
              placeholder="Alergias, porte do pet, preferência de horário..."
            />
          </label>

          <button type="submit" className="btn btn--primary form__submit">
            Enviar agendamento
          </button>
        </form>
      </div>
    </section>
  );
}
