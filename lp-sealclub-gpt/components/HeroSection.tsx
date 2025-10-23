"use client";

// Importing motion from framer-motion if you wish to add advanced animations.

/**
 * HeroSection renders the hero area of the landing page. It closely follows the
 * aesthetic of the Dora AI hero by using a large radial gradient in the
 * background, bold typography, a colour‑gradient highlight on the final line
 * and a clear call‑to‑action button. The copy is taken directly from the
 * specification provided by the user.
 */
export default function HeroSection() {
  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden pt-20 pb-32">
      {/* Large blurred radial gradient behind the hero content */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
        <div className="w-[160%] h-[160%] bg-[radial-gradient(circle_at_center,_var(--primary-start)_0%,_var(--primary-end)_100%)] opacity-50 blur-3xl" />
      </div>
      <div className="max-w-5xl text-center px-4 sm:px-8">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
          Você sempre pagou caro
          <br className="hidden md:block" />
          por algo que poderia custar menos.
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end">
            Muito menos.
          </span>
        </h1>
        <p className="mt-6 text-base md:text-lg max-w-3xl mx-auto text-gray-300">
          Agora, com o SealClub, você acessa iPhones, Apple Watch, AirPods e até
          MacBooks com preço de custo. <span className="block sm:inline">Não é
          promoção. É revolução.</span>
        </p>
        <div className="mt-10">
          <button className="inline-flex items-center px-8 py-4 font-semibold rounded-full bg-gradient-to-r from-secondary-start via-secondary-end to-primary-end hover:scale-105 transition-transform shadow-lg">
            Quero ser membro
          </button>
        </div>
      </div>
    </section>
  );
}