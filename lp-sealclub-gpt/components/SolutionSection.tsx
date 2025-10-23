"use client";

/**
 * SolutionSection enumerates the extensive list of benefits and solutions offered
 * by the SealClub. The copy is grouped into a responsive grid to keep
 * readability high across all devices.
 */
const solutions = [
  {
    title: "Preço de Custo Real",
    description: "Acesso direto aos produtos mais desejados sem as margens abusivas do varejo.",
  },
  {
    title: "Tecnologia de Ponta",
    description: "Sempre à frente, com os últimos lançamentos e inovações ao seu alcance primeiro.",
  },
  {
    title: "Suporte Exclusivo",
    description: "Suporte vitalício, consultor pessoal e garantia completa. Aqui você não é mais um. Você é membro.",
  },
  {
    title: "Agilidade Total",
    description: "Aparelho reserva se o seu der problema. Porque você não pode parar.",
  },
  {
    title: "Benefícios Contínuos",
    description: "Desconto vitalício em acessórios e assistência. Não é promoção. É privilégio.",
  },
  {
    title: "Parcelamos no cartão de crédito",
    description: "Compre com inteligência, no seu tempo. Consulte condições no resgate.",
  },
  {
    title: "Assistência técnica a preço de custo",
    description: "Você paga só pelas peças — sem margem de lucro extra da loja. É suporte profissional direto com o time Seal.",
  },
  {
    title: "Frete grátis",
    description: "Receba todos os produtos do SealClub no conforto da sua casa, sem pagar nada a mais. Frete 100% gratuito, para todo o Brasil.",
  },
  {
    title: "Kit de acessórios premium todo ano",
    description: "A cada renovação, você ganha um kit exclusivo com acessórios originais (capinha, película, carregador, etc.) para proteger e valorizar seu Apple. Presente anual só para membros.",
  },
];

export default function SolutionSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          O SealClub é o primeiro clube de compras do Brasil com acesso a Apple e
          marcas premium com preço de custo.
        </h2>
        <p className="text-gray-300 max-w-4xl mx-auto">
          Uma assinatura anual que transforma sua relação com a tecnologia.
          Economia inteligente, acesso privilegiado e a certeza de estar sempre
          um passo à frente.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((solution, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg"
          >
            <h3 className="text-lg font-semibold mb-2 text-primaryEnd">
              {solution.title}
            </h3>
            <p className="text-gray-300 text-sm">
              {solution.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}