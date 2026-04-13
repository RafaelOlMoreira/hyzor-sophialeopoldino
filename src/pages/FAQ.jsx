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
        <section id='FAQ' className='relative overflow-hidden bg-[rgb(255,249,251)] scroll-m-15 py-20 p-6 md:p-0 md:py-20 lg:place-items-center'>
            <div className="text-center">
                <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Perguntas Frequentes</span>
                <h1 className='font-playfair font-bold text-[28px] lg:text-[38px] text-[rgb(44,42,46)] px-4 py-2'>Dúvidas comuns</h1>
            </div>

            <div className="overflow-hidden pt-15 pb-10 md:px-20 lg:px-20 xl:px-40">
                {items.map((item, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div
                            key={item.pergunta}
                            className="border-b border-[rgb(224,148,181)]/40"
                        >
                            <button
                                type="button"
                                className="flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:cursor-pointer"
                                onClick={() => toggleItem(index)}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                aria-expanded={isOpen}
                                aria-controls={`accordion-content-${index}`}
                                id={`accordion-button-${index}`}
                            >
                                <span className="text-[15px] font-medium text-zinc-800 sm:text-base">
                                    {item.pergunta}
                                </span>

                                <span className={`${isOpen ? "rotate-45 transition-all duration-300" : "rotate-0 transition-all duration-300"} flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-2xl font-light leading-none text-[rgb(188,65,111)]`}>
                                    <IoIosAdd />
                                </span>
                            </button>

                            <div
                                id={`accordion-content-${index}`}
                                role="region"
                                aria-labelledby={`accordion-button-${index}`}
                                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                    }`}
                            >
                                <div className="min-h-0 px-2">
                                    <div className={`text-sm leading-6 text-zinc-600 sm:text-[15px] ${isOpen ? "pb-4" : "pb-0"}`}>
                                        {item.resposta}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className='flex justify-center'>
                <a data-aos="fade-up" data-aos-duration="1000"
                    href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20tenho%20uma%20dúvida%20sobre%20a%20psicoterapia."
                    target="_blank"
                    rel="noopener noreferrer"
                    className='flex items-center text-[rgb(188,65,111)] text-[15px] border-b border-dotted gap-1 hover:cursor-pointer'>
                    Outras Dúvidas? Fale comigo <HiMiniArrowLongRight className='mt-1' />
                </a>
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