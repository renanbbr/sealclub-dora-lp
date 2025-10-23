"use client";

/**
 * PlansSection presents the different membership tiers available within the
 * SealClub. Each plan card communicates pricing, target audience and a list
 * of benefits. The ULTRA plan is visually highlighted to draw the eye.
 */
interface Plan {
  name: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "PRO",
    price: "R$ 29",
    billing: "mês ou R$ 348 anual",
    description: "Ideal para quem deseja economia na compra de um único Apple por ano.",
    features: [
      "1 produto Apple por ano",
      "iPhone, iPad, Mac, Apple Watch, AirPods",
      "Acesso antecipado a lançamentos",
      "Suporte básico",
      "Cartão digital personalizado",
    ],
    cta: "ASSINAR O START",
  },
  {
    name: "TECH",
    price: "R$ 49",
    billing: "mês ou R$ 588 anual",
    description: "Produtos de marcas tech com preço de custo, até 2 por ano.",
    features: [
      "2 produtos por ano",
      "DJI, Garmin, JBL, Polar, Hollyland",
      "Drones e wearables com preço de custo",
      "Benefícios em acessórios e serviços",
      "Cartão físico premium",
    ],
    cta: "ASSINAR O PRIME",
  },
  {
    name: "ULTRA",
    price: "R$ 79",
    billing: "mês ou R$ 948 anual",
    description: "Acesso total ao clube com até 4 produtos por ano de qualquer marca.",
    features: [
      "4 produtos por ano",
      "Todas as marcas: Apple + Tech",
      "Liberdade total para misturar categorias",
      "Atendimento VIP e suporte vitalício",
      "Benefícios acumulativos",
    ],
    cta: "ASSINAR O ULTRA",
    featured: true,
  },
  {
    name: "ENTERPRISE",
    price: "Sob consulta",
    billing: "",
    description: "Plano corporativo para empresas.",
    features: [
      "Produtos ilimitados por ano (negociável)",
      "Todas as marcas disponíveis",
      "Acesso corporativo com maior volume",
      "Consultoria dedicada",
      "Painel personalizado",
    ],
    cta: "SABER MAIS",
  },
];

export default function PlansSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Quatro níveis. Um único objetivo: Te dar acesso ao que ninguém mais tem.
        </h2>
        <p className="text-gray-300 max-w-4xl mx-auto">
          O SealClub não é sobre gastar menos. É sobre ter mais: mais benefícios,
          mais poder de compra, mais vantagens. Escolha o plano que mais
          combina com você:
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`flex flex-col p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg ${plan.featured ? "ring-2 ring-secondary-start" : ""}`}
          >
            <h3 className="text-2xl font-bold mb-2 text-primaryEnd">
              {plan.name}
            </h3>
            <div className="flex items-baseline space-x-1 mb-4">
              <span className="text-3xl font-extrabold">{plan.price}</span>
              {plan.billing && (
                <span className="text-sm text-gray-400"> {plan.billing}</span>
              )}
            </div>
            <p className="text-sm text-gray-300 mb-4 flex-grow">
              {plan.description}
            </p>
            <ul className="space-y-2 mb-4 text-gray-300 text-sm list-disc list-inside">
              {plan.features.map((feat, idx2) => (
                <li key={idx2}>{feat}</li>
              ))}
            </ul>
            <button className="mt-auto inline-flex items-center justify-center px-6 py-3 font-semibold rounded-full bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end hover:scale-105 transition-transform shadow-md text-sm">
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <a
          href="#"
          className="text-primaryEnd underline hover:text-secondary-start transition-colors"
        >
          Saber mais
        </a>
      </div>
    </section>
  );
}