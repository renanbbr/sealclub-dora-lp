"use client";

/**
 * TestimonialsSection showcases real feedback from SealClub members. Cards are
 * laid out in a responsive grid and feature the testimonial text along with
 * the member's name and membership tier.
 */
interface Testimonial {
  name: string;
  membership: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Alex P.",
    membership: "Membro Prime desde 2023",
    quote:
      "Mudar para o SealClub foi a melhor decisão financeira que fiz relacionada à tecnologia. A economia é real, e o acesso aos lançamentos é surreal. Indico de olhos fechados!",
  },
  {
    name: "Bruna S.",
    membership: "Membro Ultra desde 2022",
    quote:
      "O atendimento é outro nível! Tive uma dúvida sobre meu MacBook e o consultor resolveu na hora. Fora a economia, claro!",
  },
  {
    name: "Carlos M.",
    membership: "Membro Start desde 2024",
    quote:
      "Finalmente consegui ter o iPhone do ano sem vender um rim! O SealClub é revolucionário.",
  },
  {
    name: "Fernanda L.",
    membership: "Membro Prime desde 2023",
    quote:
      "Já indiquei pra todos os meus amigos. Acesso a produtos de ponta com preço justo e ainda com benefícios exclusivos. Não tem como ser melhor.",
  },
  {
    name: "Ricardo G.",
    membership: "Membro Ultra desde 2022",
    quote:
      "Como fotógrafo, preciso estar sempre com os melhores equipamentos. O SealClub facilitou demais minha vida e meu bolso!",
  },
  {
    name: "Juliana A.",
    membership: "Membro Start desde 2023",
    quote:
      "Achei que era bom demais pra ser verdade, mas é real! Já estou no meu segundo ano e super satisfeita.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Pronto para Elevar Sua Experiência Tecnológica?
        </h2>
        <p className="text-gray-300 max-w-4xl mx-auto">
          Junte-se à comunidade que está redefinindo o acesso à tecnologia de ponta.
          Seu upgrade inteligente começa agora.
        </p>
        <button className="mt-6 inline-flex items-center px-8 py-4 font-semibold rounded-full bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end hover:scale-105 transition-transform shadow-lg">
          Quero Minha Vantagem Exclusiva
        </button>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg flex flex-col"
          >
            <p className="text-gray-200 italic mb-4 flex-grow">“{t.quote}”</p>
            <div className="mt-auto">
              <p className="text-base font-semibold text-primaryEnd">
                {t.name}
              </p>
              <p className="text-sm text-gray-400">{t.membership}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}