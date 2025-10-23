"use client";

/**
 * BrandsSection emphasises the exclusivity of the SealClub by listing several
 * premium brands that members gain access to. The section includes a tagline,
 * a bold headline and a grid of brand names set in a translucent glass card
 * style. A call‑to‑action invites the reader to explore the plans.
 */
const brands = [
  "Apple",
  "DJI",
  "Garmin",
  "JBL",
  "Polar",
  "Hollyland",
  "Sony",
  "Beats",
  "DJI Mini",
];

export default function BrandsSection() {
  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <p className="text-sm uppercase tracking-widest text-primaryEnd">
          Você não vai assinar o SealClub só por causa de um iPhone…
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">
          O SealClub te dá acesso privilegiado às marcas mais desejadas do mundo
        </h2>
        <p className="text-lg font-medium text-secondary-start">
          Vai assinar porque vai ter acesso a TODAS essas marcas — com preço de
          custo.
        </p>
        <p className="text-gray-300 max-w-4xl mx-auto mt-4">
          Enquanto o público geral paga o preço cheio, os membros do SealClub
          recebem o mesmo produto, direto da fonte, com condições que ninguém
          mais tem. Conecte-se ao ecossistema completo de tecnologia. Todas as
          marcas que movem o futuro estão aqui.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-12">
        {brands.map((brand, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center p-4 rounded-xl border border-border bg-surface backdrop-blur-md shadow-md animate-float"
            style={{ animationDelay: `${(idx % 5) * 0.3}s` }}
          >
            <span className="text-xl font-semibold text-white uppercase tracking-wide">
              {brand}
            </span>
          </div>
        ))}
      </div>
      <div className="text-center">
        <button className="inline-flex items-center px-8 py-4 font-semibold rounded-full bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end hover:scale-105 transition-transform shadow-lg">
          VER PLANOS E ACESSAR
        </button>
      </div>
    </section>
  );
}