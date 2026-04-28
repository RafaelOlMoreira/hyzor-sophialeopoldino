import React from 'react'

import { LuCalendarCheck } from "react-icons/lu";
import { LuClock3 } from "react-icons/lu";
import { AiOutlinePlaySquare } from "react-icons/ai";
import { FiCalendar } from "react-icons/fi";
import { RiGlobalLine } from "react-icons/ri";

function HowItWorks() {
    return (
        <>
            <section id='ComoFunciona' className='relative overflow-hidden text-center lg:place-items-center bg-[rgb(255,249,251)] scroll-m-15 p-6 md:p-0 md:py-20 py-20 lg:py-30'>
                <div className='md:px-20 lg:px-20'>
                    <div data-aos="fade-up" data-aos-duration="1000">
                        <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Como Funciona</span>
                        <h1 className='font-playfair font-bold text-[28px] lg:text-[35px] text-[rgb(44,42,46)]'>Um espaço de escuta, acolhimento e compreensão</h1>
                    </div>
                    <div className='flex flex-col gap-10 pt-12 lg:px-32'>
                        <p data-aos="fade-up" data-aos-duration="1000"
                            className='font-inter text-[rgb(107,91,110)] leading-normal'>Os atendimentos são realizados de forma online, um formato tão eficiente quanto o presencial, em um ambiente seguro e sigiloso, respeitando o seu tempo e a sua história.</p>
                        <div data-aos="fade-up" data-aos-duration="1000"
                            className='bg-[rgb(253,242,246)] border-l-4 border-[rgb(224,148,181)] p-6 lg:p-10 rounded-r-lg text-left'>
                            <span className='font-playfair italic text-xl'>Cada processo é único.</span>
                            <p className='pt-4 font-inter text-[rgb(107,91,110)] text-md pr-2'>Ao longo das sessões, trabalhamos para compreender padrões que se repetem nas suas relações e construir novas formas de se posicionar, com mais clareza e segurança.</p>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="1000"
                            className='border border-[rgb(224,148,181)] p-6 rounded-xl flex flex-col lg:flex-row gap-6 lg:gap-0 justify-center'>
                            {card.map((card, index) => (
                                <div
                                    key={index}
                                    className={`flex flex-col items-center gap-0.5 lg:gap-2 lg:px-8 lg:py-4 ${index === 1 ? "lg:border-x lg:border-[rgb(224,148,181)]" : ""
                                        }`}
                                >
                                    {card.icon}
                                    < h6 className='text-black font-semibold text-sm lg:text-md' > {card.title}</h6>
                                    <p className='text-[rgb(107,91,110)] text-xs lg:text-sm'>{card.span}</p>
                                </div>
                            ))}
                        </div>
                        <div data-aos="fade-up" data-aos-duration="1000"
                            className='grid grid-cols-2 md:grid-cols-none grid-rows-2 md:grid-rows-none md:flex items-center justify-center gap-3'>
                            <div className='col-span-2 lg:col-span-1 justify-self-center flex items-center justify-center p-2 px-4 bg-[rgb(245,195,221)] w-min rounded-full text-nowrap gap-2'>
                                <AiOutlinePlaySquare className='text-[rgb(188,65,111)]' />
                                <span className='text-[rgb(107,91,110)] text-[12px]'>Atendimento online</span>
                            </div>
                            <div className='flex justify-self-center items-center p-2 px-4 bg-[rgb(245,195,221)] rounded-full w-min text-nowrap gap-2'>
                                <FiCalendar className='text-[rgb(188,65,111)]' />
                                <span className='text-[rgb(107,91,110)] text-[12px]'>Horários flexíveis</span>
                            </div>
                            <div className='flex justify-self-center items-center p-2 px-4 bg-[rgb(245,195,221)] rounded-full w-min text-nowrap gap-2'>
                                <RiGlobalLine className='text-[rgb(188,65,111)]' />
                                <span className='text-[rgb(107,91,110)] text-[12px]'>Brasil e exterior</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </>
    )
}

export default HowItWorks

const card = [
    {
        icon: <LuCalendarCheck className='text-[rgb(188,65,111)] size-5' />,
        title: "Frequência",
        span: "Geralmente uma vez por semana",
    },
    {
        icon: <LuClock3 className='text-[rgb(188,65,111)] size-5' />,
        title: "Duração",
        span: "Cerca de 50 minutos por sessão",
    },
    {
        icon: <AiOutlinePlaySquare className='text-[rgb(188,65,111)] size-5' />,
        title: "Formato",
        span: "100% online, por videochamada",
    },
]