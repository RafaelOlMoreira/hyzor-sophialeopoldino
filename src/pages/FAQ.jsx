import { useState } from "react";

import { IoIosAdd } from "react-icons/io";
import { HiMiniArrowLongRight } from "react-icons/hi2";

function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleItem = (index) => {
        setOpenIndex((current) => (current === index ? null : index));
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleItem(index);
        }
    };

    return (
        <section id='FAQ' className='relative overflow-hidden bg-[rgb(255,249,251)] scroll-m-20 px-6 md:px-12 xl:px-20 py-24 lg:py-36'>
            <div className='max-w-3xl mx-auto'>

                {/* Cabeçalho */}
                <div className='flex flex-col items-center text-center'>
                    <span data-reveal className='eyebrow eyebrow-center'>Perguntas Frequentes</span>
                    <h2 data-reveal style={{ '--reveal-delay': '80ms' }}
                        className='display font-medium text-[2rem] md:text-[2.7rem] lg:text-[3.1rem] text-[rgb(44,42,46)] mt-6'>
                        Dúvidas comuns
                    </h2>
                </div>

                {/* Acordeão */}
                <div className="mt-14">
                    {items.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <div
                                key={item.pergunta}
                                data-reveal
                                style={{ '--reveal-delay': `${index * 50}ms` }}
                                className="border-b border-[rgb(224,148,181)]/40 first:border-t"
                            >
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between gap-6 py-6 text-left hover:cursor-pointer"
                                    onClick={() => toggleItem(index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    aria-expanded={isOpen}
                                    aria-controls={`accordion-content-${index}`}
                                    id={`accordion-button-${index}`}
                                >
                                    <span className={`font-playfair text-lg md:text-xl transition-colors duration-300 ${isOpen ? "text-[rgb(175,34,85)]" : "text-[rgb(44,42,46)]"}`}>
                                        {item.pergunta}
                                    </span>

                                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-2xl font-light leading-none transition-all duration-300 ${isOpen ? "rotate-45 bg-[rgb(175,34,85)] border-[rgb(175,34,85)] text-white" : "rotate-0 border-[rgb(224,148,181)]/60 text-[rgb(188,65,111)]"}`}>
                                        <IoIosAdd />
                                    </span>
                                </button>

                                <div
                                    id={`accordion-content-${index}`}
                                    role="region"
                                    aria-labelledby={`accordion-button-${index}`}
                                    className={`grid overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                                >
                                    <div className="min-h-0">
                                        <p className={`font-inter text-[15px] md:text-base leading-[1.8] text-[rgb(107,91,110)] pr-10 ${isOpen ? "pb-7" : "pb-0"}`}>
                                            {item.resposta}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Link de apoio */}
                <div className='mt-12 flex justify-center'>
                    <a data-reveal
                        href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20tenho%20uma%20dúvida%20sobre%20a%20psicoterapia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className='link-arrow inline-flex items-center gap-2 font-inter text-[15px] text-[rgb(188,65,111)] hover:cursor-pointer'>
                        <span className='link-underline'>Outras dúvidas? Fale comigo</span>
                        <HiMiniArrowLongRight className='size-4' />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default FAQ;

const items = [
    {
        pergunta: "Para quem é o atendimento?",
        resposta:
            "O atendimento é voltado para adolescentes a partir de 12 anos e mulheres que buscam compreender melhor seus padrões emocionais e relacionais, e construir formas mais seguras de se posicionar nas suas relações.",
    },
    {
        pergunta: "Como funciona a psicoterapia online?",
        resposta:
            "A psicoterapia acontece por vídeo, em um ambiente seguro e sigiloso. Você pode realizar as sessões de onde estiver, desde que tenha um espaço com privacidade e uma boa conexão.",
    },
    {
        pergunta: "Atende apenas no Brasil?",
        resposta:
            "Não. Os atendimentos são online, então podem ser realizados tanto no Brasil quanto no exterior.",
    },
    {
        pergunta: "Qual a frequência das sessões?",
        resposta:
            "As sessões acontecem, geralmente, uma vez por semana.",
    },
    {
        pergunta: "Qual a duração de cada sessão?",
        resposta:
            "Cada sessão tem duração média de 50 minutos.",
    },
    {
        pergunta: "A psicoterapia é sigilosa?",
        resposta:
            "Sim. O sigilo é um dos princípios fundamentais do atendimento psicológico, garantindo um espaço seguro e confidencial para você.",
    },
];
