"use client";

/**
 * ProblemSection outlines the pain points customers face when shopping for
 * technology products in traditional retail. The problems are displayed in a
 * responsive grid of cards, using warm accent colours to convey frustration.
 */
const problems = [
  {
    title: "Preços Exorbitantes",
    description: "O varejo tradicional inflaciona os preços, e você paga a conta.",
  },
  {
    title: "Tempo Desperdiçado",
    description: "Processos de compra lentos e filas que minam sua paciência.",
  },
  {
    title: "Atendimento Impessoal",
    description: "Suporte genérico que não entende suas reais necessidades tecnológicas.",
  },
  {
    title: "Falta de Prioridade",
    description: "Atrasos e descaso? Como cliente comum, você não é a prioridade.",
  },
];

export default function ProblemSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          A Realidade Frustrante de Comprar no Varejo
        </h2>
        <p className="text-gray-300 max-w-3xl mx-auto">
          Você já se sentiu refém de um sistema que parece feito para te fazer
          gastar mais e esperar mais? Chega disso.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((problem, idx) => (
          <div
            key={idx}
            className="relative p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2 text-secondary-start">
              {problem.title}
            </h3>
            <p className="text-gray-300 text-sm">
              {problem.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}