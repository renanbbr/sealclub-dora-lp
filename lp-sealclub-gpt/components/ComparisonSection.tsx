"use client";

/**
 * ComparisonSection contrasts the prices of popular products in the traditional
 * retail market versus those available to SealClub members. Each product is
 * displayed in its own card with price details and savings highlighted. At the
 * bottom, a disclaimer clarifies the exemplary nature of the prices and an
 * explanatory paragraph reinforces the unique value proposition.
 */
interface ProductComparison {
  name: string;
  retail: number;
  sealPrice: number;
  savings: number;
}

const products: ProductComparison[] = [
  {
    name: "iPhone 16 Pro Max",
    retail: 8299,
    sealPrice: 6984.21,
    savings: 1314.79,
  },
  {
    name: "MacBook Air M3",
    retail: 8399,
    sealPrice: 6976.43,
    savings: 1422.57,
  },
  {
    name: "AirPods Pro 2",
    retail: 1979,
    sealPrice: 1512.31,
    savings: 466.69,
  },
  {
    name: "Drone DJI Mini 4 Pro",
    retail: 10589,
    sealPrice: 8234.67,
    savings: 2354.33,
  },
  {
    name: "Bike Elétrica V9 Plus",
    retail: 9349,
    sealPrice: 7562.89,
    savings: 1786.11,
  },
  {
    name: "Boombox 3 Wifi",
    retail: 2899,
    sealPrice: 2512.54,
    savings: 386.46,
  },
];

/**
 * Formats a number into Brazilian Real currency with thousands separators.
 */
function formatCurrency(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function ComparisonSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <p className="text-sm uppercase tracking-widest text-primaryEnd">
          O que você paga hoje VS o que pagaria como membro do SealClub
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">
          A diferença é tão absurda que parece mentira.
          <br className="hidden md:block" />
          Mas é exatamente isso que faz do SealClub algo único.
        </h2>
        <p className="text-gray-300 max-w-4xl mx-auto">
          Com o mesmo produto, da mesma marca, com a mesma garantia… você pode
          economizar centenas ou milhares de reais. Todos os anos.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold mb-2 text-primaryEnd">
                {product.name}
              </h3>
              <div className="text-sm space-y-1">
                <p>
                  <span className="font-medium text-gray-400">Varejo:</span>
                  <span className="ml-2 line-through text-gray-500">
                    {formatCurrency(product.retail)}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-gray-400">SealClub:</span>
                  <span className="ml-2 text-green-300 font-semibold">
                    {formatCurrency(product.sealPrice)}
                  </span>
                </p>
                <p>
                  <span className="font-medium text-gray-400">Economia:</span>
                  <span className="ml-2 text-secondary-start font-semibold">
                    {formatCurrency(product.savings)}
                  </span>
                </p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <button className="inline-flex items-center px-6 py-3 font-semibold text-sm rounded-full bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end hover:scale-105 transition-transform shadow-md">
                QUERO APROVEITAR
              </button>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-8 text-center">
        * Preços exemplificativos e sujeitos a variação. Consulte os termos do
        seu plano.
      </p>
      <p className="text-gray-300 max-w-4xl mx-auto mt-6 text-center">
        Esses são os valores reais comparados com as condições de compra do
        SealClub. Os membros acessam diretamente os fornecedores com preço de
        custo, prioridade e garantia exclusiva.
      </p>
    </section>
  );
}