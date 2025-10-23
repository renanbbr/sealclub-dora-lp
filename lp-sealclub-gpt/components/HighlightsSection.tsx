"use client";

/**
 * HighlightsSection presents the key benefits of joining the SealClub. Each
 * feature is displayed in a glassmorphic card that gently floats up and down.
 */
const features = [
  {
    title: "Preço de custo real",
    description:
      "Acesso a iPhones, Macs e mais com o mesmo valor pago pela loja. Sem truques, sem juros.",
  },
  {
    title: "Exclusividade garantida",
    description:
      "Clube fechado com número limitado de membros. Não é para todos — é para quem valoriza experiência premium.",
  },
  {
    title: "Aceitamos seu aparelho usado",
    description:
      "Use seu iPhone atual como forma de pagamento. Pague menos sem abrir mão de nada.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Transforme a forma como você compra Apple no Brasil
        </h2>
        <p className="text-gray-300 max-w-3xl mx-auto">
          Com o SealClub, você não precisa mais esperar promoção nem parcelar com
          juros. Aqui você tem acesso inteligente a produtos Apple com valor
          real de mercado.
        </p>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, idx) => (
          <div
            key={idx}
            className="relative p-6 rounded-2xl border border-border bg-surface backdrop-blur-md shadow-lg animate-float"
            style={{ animationDelay: `${idx * 0.5}s` }}
          >
            {/* subtle coloured glow inside each card */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-br from-primaryStart/30 to-primaryEnd/10 blur-2xl opacity-30" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-300 text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}