import React from 'react'

import { LuCalendarCheck, LuClock3 } from "react-icons/lu";
import { AiOutlinePlaySquare } from "react-icons/ai";
import { FiCalendar } from "react-icons/fi";
import { RiGlobalLine } from "react-icons/ri";

function HowItWorks() {
    return (
        <>
            <section id='ComoFunciona' className='relative overflow-hidden bg-[rgb(255,249,251)] scroll-m-20 px-6 md:px-12 xl:px-20 py-24 lg:py-36'>
                <div className='max-w-[1100px] mx-auto'>

                    {/* Cabeçalho */}
                    <div className='flex flex-col items-center text-center'>
                        <span data-reveal className='eyebrow eyebrow-center'>Como Funciona</span>
                        <h2 data-reveal style={{ '--reveal-delay': '80ms' }}
                            className='display font-medium text-[2rem] md:text-[2.7rem] lg:text-[3.1rem] text-[rgb(44,42,46)] mt-6 max-w-2xl'>
                            Um espaço de escuta, acolhimento e compreensão
                        </h2>
                        <p data-reveal style={{ '--reveal-delay': '140ms' }}
                            className='font-inter text-[rgb(107,91,110)] leading-[1.85] text-[16.5px] mt-7 max-w-xl'>
                            Os atendimentos são realizados de forma online, um formato tão eficiente quanto o presencial,
                            em um ambiente seguro e sigiloso, respeitando o seu tempo e a sua história.
                        </p>
                    </div>

                    {/* Pull-quote */}
                    <figure data-reveal className='mt-16 text-center'>
                        <blockquote className='pullquote text-[1.7rem] md:text-[2.2rem] text-[rgb(44,42,46)]'>
                            Cada processo é único.
                        </blockquote>
                        <figcaption className='font-inter text-[rgb(107,91,110)] leading-[1.8] text-[15.5px] mt-5 max-w-xl mx-auto'>
                            Ao longo das sessões, trabalhamos para compreender padrões que se repetem nas suas relações
                            e construir novas formas de se posicionar, com mais clareza e segurança.
                        </figcaption>
                    </figure>

                    {/* Trio de informações */}
                    <div data-reveal className='mt-16 grid sm:grid-cols-3 rounded-2xl border border-[rgb(224,148,181)]/40 bg-white overflow-hidden'>
                        {card.map((item, index) => (
                            <div
                                key={index}
                                className={`flex flex-col items-center text-center gap-2.5 px-8 py-10 ${index > 0 ? "border-t sm:border-t-0 sm:border-l border-[rgb(224,148,181)]/40" : ""}`}>
                                {item.icon}
                                <h6 className='font-playfair text-lg text-[rgb(44,42,46)] mt-1'>{item.title}</h6>
                                <p className='font-inter text-[rgb(107,91,110)] text-sm'>{item.span}</p>
                            </div>
                        ))}
                    </div>

                    {/* Chips */}
                    <div data-reveal style={{ '--reveal-delay': '120ms' }} className='mt-10 flex flex-wrap items-center justify-center gap-3'>
                        {chips.map((chip) => (
                            <div key={chip.label} className='inline-flex items-center gap-2 py-2 px-4 border border-[rgb(224,148,181)]/50 rounded-full'>
                                {chip.icon}
                                <span className='font-inter text-[rgb(107,91,110)] text-[12.5px]'>{chip.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section >
        </>
    )
}

export default HowItWorks

const card = [
    {
        icon: <LuCalendarCheck className='text-[rgb(188,65,111)] size-6' />,
        title: "Frequência",
        span: "Geralmente uma vez por semana",
    },
    {
        icon: <LuClock3 className='text-[rgb(188,65,111)] size-6' />,
        title: "Duração",
        span: "Cerca de 50 minutos por sessão",
    },
    {
        icon: <AiOutlinePlaySquare className='text-[rgb(188,65,111)] size-6' />,
        title: "Formato",
        span: "100% online, por videochamada",
    },
]

const chips = [
    {
        icon: <AiOutlinePlaySquare className='text-[rgb(188,65,111)] size-4' />,
        label: "Atendimento online",
    },
    {
        icon: <FiCalendar className='text-[rgb(188,65,111)] size-4' />,
        label: "Horários flexíveis",
    },
    {
        icon: <RiGlobalLine className='text-[rgb(188,65,111)] size-4' />,
        label: "Brasil e exterior",
    },
]
