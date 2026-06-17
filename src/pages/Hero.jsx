import React from 'react'

import { FaWhatsapp } from "react-icons/fa";
import { HiMiniArrowLongRight, HiMiniArrowLongDown } from "react-icons/hi2";

function Hero() {
    return (
        <>
            <section className='relative min-h-screen flex items-center overflow-hidden bg-[rgb(255,249,251)]'>
                {/* Aurora atmosférica (decorativa, atrás de tudo) */}
                <div className='aurora' aria-hidden='true'>
                    <span />
                    <span />
                    <span />
                </div>

                <div className='relative z-10 w-full px-6 md:px-12 xl:px-20 pt-32 pb-20 lg:py-28'>
                    <div className='grid lg:grid-cols-12 gap-12 lg:gap-10 items-center max-w-[1400px] mx-auto'>

                        {/* Texto */}
                        <div className='lg:col-span-7 xl:col-span-6 flex flex-col'>
                            <span data-reveal className='eyebrow'>Psicóloga Clínica · CRP 04/80685</span>

                            <h1 data-reveal style={{ '--reveal-delay': '90ms' }}
                                className='display font-medium text-[2.6rem] sm:text-5xl lg:text-[4.1rem] text-[rgb(44,42,46)] mt-7'>
                                Você sabe o que <em className='font-semibold text-[rgb(175,34,85)]'>sente</em>.
                            </h1>

                            <p data-reveal style={{ '--reveal-delay': '180ms' }}
                                className='measure font-inter text-[rgb(107,91,110)] leading-[1.85] text-[17px] mt-7'>
                                Mas, nas relações, nem sempre consegue sustentar isso sem medo de perder o outro.
                                A terapia pode ser um espaço para compreender esses padrões e construir formas mais
                                seguras de se posicionar.
                            </p>

                            <div data-reveal style={{ '--reveal-delay': '280ms' }}
                                className='flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 mt-10'>
                                <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className='btn-premium inline-flex items-center justify-center gap-3 py-4 px-8 rounded-full font-inter text-[15px] text-white bg-[rgb(175,34,85)]'>
                                    <FaWhatsapp className='size-[18px]' />
                                    <span>Agendar minha sessão</span>
                                    <HiMiniArrowLongRight className='size-4' />
                                </a>

                                <a href="#SobreMim"
                                    className='link-arrow inline-flex items-center gap-2 font-inter text-[15px] text-[rgb(44,42,46)]'>
                                    <span className='link-underline'>Conhecer meu trabalho</span>
                                    <HiMiniArrowLongDown className='size-4 text-[rgb(188,65,111)]' />
                                </a>
                            </div>

                            <div data-reveal style={{ '--reveal-delay': '360ms' }} className='flex items-center gap-4 mt-12'>
                                <span className='h-px w-12 bg-[rgb(224,148,181)]/60' />
                                <span className='font-inter text-[12px] tracking-[0.18em] uppercase text-[rgb(107,91,110)]'>
                                    Atendimento online · Brasil e exterior
                                </span>
                            </div>
                        </div>

                        {/* Retrato editorial */}
                        <div data-reveal="fade-left" style={{ '--reveal-delay': '200ms' }}
                            className='lg:col-span-5 xl:col-span-6 flex justify-center lg:justify-end'>
                            <div className='relative w-[280px] sm:w-[340px] lg:w-[400px]'>
                                {/* moldura de acento deslocada */}
                                <div className='absolute -inset-3 lg:-inset-4 rounded-[2rem] rounded-t-[150px] border border-[rgb(224,148,181)]/60' aria-hidden='true' />

                                {/* foto */}
                                <div className='portrait relative overflow-hidden rounded-[2rem] rounded-t-[150px] aspect-[4/5] shadow-[0_40px_80px_-40px_rgb(188,65,111,0.45)]'>
                                    <img src="/sophia.jpg" alt="Sophia Leopoldino, psicóloga clínica" className='h-full w-full object-cover object-center' />
                                </div>

                                {/* legenda flutuante */}
                                <div className='absolute -bottom-6 -left-4 sm:-left-6 bg-white/90 backdrop-blur-sm border border-[rgb(224,148,181)]/40 rounded-2xl px-5 py-3 shadow-[0_20px_45px_-25px_rgb(188,65,111,0.5)]'>
                                    <p className='font-playfair text-[rgb(44,42,46)] leading-tight'>Sophia Leopoldino</p>
                                    <p className='font-inter text-[10px] tracking-[0.15em] uppercase text-[rgb(188,65,111)] mt-0.5'>CRP 04/80685 · Psicanálise</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero
