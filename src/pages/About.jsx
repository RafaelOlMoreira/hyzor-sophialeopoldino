import React from 'react'

import { FiBookOpen } from "react-icons/fi";
import { RiVerifiedBadgeLine } from "react-icons/ri";

function About() {
    return (
        <>
            <section id='SobreMim' className='relative overflow-hidden bg-[rgb(255,249,251)] scroll-m-20'>
                <div className='px-6 md:px-12 xl:px-20 py-24 lg:py-36 max-w-[1400px] mx-auto'>

                    {/* Cabeçalho da seção */}
                    <div className='flex items-center justify-between gap-6'>
                        <span data-reveal className='eyebrow'>Sobre Mim</span>
                        <span data-reveal className='section-index'>01 — 04</span>
                    </div>
                    <h2 data-reveal style={{ '--reveal-delay': '80ms' }}
                        className='display font-medium text-[2rem] md:text-[2.7rem] lg:text-[3.1rem] text-[rgb(44,42,46)] mt-6 max-w-3xl'>
                        Uma escuta que acolhe antes de interpretar
                    </h2>

                    <div className='hairline mt-12 mb-14' data-reveal />

                    <div className='grid lg:grid-cols-12 gap-12 lg:gap-16'>

                        {/* Retrato + credencial + citação */}
                        <div className='lg:col-span-5'>
                            <div data-reveal="fade-right" className='relative w-full max-w-[360px] mx-auto lg:mx-0'>
                                <div className='portrait relative overflow-hidden rounded-[1.75rem] aspect-[4/5] border border-[rgb(224,148,181)]/40 bg-white shadow-[0_36px_70px_-40px_rgb(188,65,111,0.4)]'>
                                    <img src="/sophia.png" alt="Sophia Leopoldino" className='h-full w-full object-cover object-top' />
                                </div>
                                <div className='mt-6 pl-1'>
                                    <h6 className='font-playfair text-xl text-[rgb(44,42,46)]'>Sophia Leopoldino</h6>
                                    <span className='font-inter text-[12px] tracking-[0.12em] uppercase text-[rgb(188,65,111)]'>Psicóloga Clínica · CRP 04/80685</span>
                                </div>
                            </div>

                            <figure data-reveal="fade-right" style={{ '--reveal-delay': '120ms' }}
                                className='mt-10 border-l-2 border-[rgb(224,148,181)] pl-6'>
                                <blockquote className='pullquote text-xl lg:text-2xl text-[rgb(44,42,46)]'>
                                    "Nunca somos tão indefesos contra o sofrimento como quando amamos."
                                </blockquote>
                                <figcaption className='mt-4 font-inter text-sm text-[rgb(107,91,110)]'>— Sigmund Freud</figcaption>
                            </figure>
                        </div>

                        {/* Texto editorial */}
                        <div className='lg:col-span-7 flex flex-col gap-6 font-inter text-[rgb(107,91,110)] leading-[1.85] text-[16.5px]'>
                            <p data-reveal className='measure'>Sou psicóloga formada pela <strong className='font-semibold text-[rgb(44,42,46)]'>Universidade Federal de Minas Gerais (UFMG)</strong> e trabalho com atendimentos clínicos orientados pela psicanálise. Minha escuta é voltada para aquilo que muitas vezes não conseguimos dizer com facilidade, mas que aparece nas relações, nas escolhas, nas repetições e nos sofrimentos que se tornam difíceis de nomear.</p>
                            <p data-reveal style={{ '--reveal-delay': '60ms' }} className='measure'>Ao longo da minha trajetória, percebi que muitas mulheres chegam à terapia com uma dor em comum: a dificuldade de se posicionar, de impor limites, de dizer o que sentem e o que desejam sem culpa, sem medo de rejeição ou de perder o outro. Muitas vezes, são mulheres que se colocam sempre em segundo lugar, que sustentam relações desgastantes, que sentem que dão muito e recebem pouco, e que não conseguem entender por que repetem certos padrões.</p>
                            <p data-reveal style={{ '--reveal-delay': '120ms' }} className='measure'>Meu trabalho clínico é ajudar essas mulheres a compreenderem sua própria história, suas relações e a forma como se colocam no mundo. A terapia, nesse processo, não é sobre dar conselhos ou dizer o que você deve fazer, mas sobre te ajudar a construir uma posição mais consciente, mais firme e mais verdadeira nas suas relações e na sua vida.</p>
                            <p data-reveal style={{ '--reveal-delay': '180ms' }} className='measure'>Acredito em um processo terapêutico que promove autonomia emocional, fortalecimento interno e a possibilidade de construir relações mais saudáveis, onde você não precise se abandonar para manter o outro por perto.</p>

                            <div data-reveal style={{ '--reveal-delay': '220ms' }} className='flex flex-wrap gap-3 mt-4 text-sm'>
                                <div className='inline-flex items-center gap-2.5 py-2 px-4 border border-[rgb(224,148,181)]/50 rounded-full text-[rgb(107,91,110)]'>
                                    <FiBookOpen className='size-4 text-[rgb(188,65,111)]' />
                                    <span>Atendimento Online</span>
                                </div>
                                <div className='inline-flex items-center gap-2.5 py-2 px-4 border border-[rgb(224,148,181)]/50 rounded-full text-[rgb(107,91,110)]'>
                                    <RiVerifiedBadgeLine className='size-4 text-[rgb(188,65,111)]' />
                                    <span>CRP 04/80685</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default About
