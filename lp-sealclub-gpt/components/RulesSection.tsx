"use client";

import { useState } from "react";

/**
 * RulesSection outlines the SealClub rules and includes a frequently asked
 * questions (FAQ) accordion. Each FAQ item can be expanded or collapsed.
 */
interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "A assinatura do SealClub tem fidelidade mínima?",
    answer:
      "Sim. A assinatura é anual, garantindo acesso aos benefícios exclusivos durante todo o período. O compromisso mínimo é de 12 meses, vinculado ao uso dos benefícios do plano escolhido.",
  },
  {
    question: "Existe limite de produtos que posso comprar com preço de custo?",
    answer:
      "Sim. Cada plano prevê cotas anuais por categoria. Por exemplo, você pode adquirir até 1 iPhone, 1 Apple Watch, 1 JBL, etc., por ano. Essa regra mantém o clube justo e sustentável para todos.",
  },
  {
    question: "Quando posso começar a usar os benefícios após assinar?",
    answer:
      "O acesso aos benefícios é imediato após a confirmação da assinatura. Você já pode aproveitar as vantagens sem precisar esperar carência.",
  },
  {
    question: "Os benefícios do clube podem ser transferidos para outra pessoa?",
    answer:
      "Não. O uso dos benefícios e dos produtos adquiridos pelo clube é pessoal e intransferível. Cada membro pode incluir membros extras em seu plano, mas cada um terá sua própria cota e acesso individual.",
  },
  {
    question: "Como funciona o cancelamento dentro dos 7 dias?",
    answer:
      "Você pode cancelar sua assinatura dentro de 7 dias após a contratação, de acordo com o Código de Defesa do Consumidor — caso já tenha efetuado a compra ela será cancelada também junto à assinatura. Basta solicitar o cancelamento pelo nosso canal oficial.",
  },
  {
    question: "Posso cancelar depois de usar algum benefício?",
    answer:
      "Após utilizar algum benefício (ex: comprar um produto com preço de custo), não é mais possível cancelar de imediato. Sua assinatura segue ativa até o fim do ciclo anual contratado, garantindo que o acesso privilegiado permaneça justo para todos os membros.",
  },
  {
    question: "Os membros extras têm os mesmos direitos?",
    answer:
      "Sim! Membros extras seguem as mesmas regras do titular: mesmos limites de cotas, benefícios e regras de uso. Tudo transparente e controlado no painel do assinante.",
  },
  {
    question: "Como acompanho meus resgates e benefícios?",
    answer:
      "Tudo é feito pelo seu Painel do Membro: você acompanha o histórico de resgates, validade da assinatura, controle de membros extras e informações do seu plano, com total transparência.",
  },
];

export default function RulesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-container">
      <div className="text-center space-y-4 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Regras do jogo.
          <br className="hidden md:block" />
          E é exatamente isso que torna o SealClub seguro, exclusivo e confiável.
        </h2>
        <p className="text-gray-300 max-w-4xl mx-auto">
          A proposta do SealClub não é vender em massa. É oferecer acesso
          controlado, com benefícios reais — por isso, nós levamos as regras a
          sério.
        </p>
      </div>
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 text-left">
          <label className="inline-flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={true}
              readOnly
              className="form-checkbox h-5 w-5 text-primaryEnd rounded-md focus:ring-0 focus:outline-none"
            />
            <span className="font-semibold">FAQ - Perguntas Frequentes</span>
          </label>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-border rounded-xl bg-surface backdrop-blur-md shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center px-6 py-4 text-left"
                >
                  <span className="font-medium text-primaryEnd">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-gray-300 text-sm">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}