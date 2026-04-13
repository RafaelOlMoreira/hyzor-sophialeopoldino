import React from 'react'

import { FiBookOpen } from "react-icons/fi";
import { RiVerifiedBadgeLine } from "react-icons/ri";

function About() {
    return (
        <>
            <section id='SobreMim' className='relative overflow-hidden bg-[rgb(255,249,251)] scroll-m-15'>
                <div className='p-6 md:px-20 xl:px-40 pb-15 lg:pb-32'>
                    <div className='lg:grid lg:grid-cols-2 lg:gap-20'>
                        <div className='flex flex-col gap-5'>
                            <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]' data-aos="fade-right" data-aos-duration="1000">Sobre Mim</span>
                            <h1 className='font-playfair font-bold text-[28px] lg:text-[34px] text-[rgb(44,42,46)]' data-aos="fade-right" data-aos-duration="1000">Uma escuta que acolhe antes de interpretar</h1>
                            <div className='flex flex-col gap-3 font-inter text-[rgb(107,91,110)] leading-7'>
                                <p data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500">Sou psicóloga formada pela <strong>Universidade Federal de Minas Gerais (UFMG)</strong> e trabalho com atendimentos clínicos orientados pela psicanálise. Minha escuta é voltada para aquilo que muitas vezes não conseguimos dizer com facilidade, mas que aparece nas relações, nas escolhas, nas repetições e nos sofrimentos que se tornam difíceis de nomear.</p>
                                <p data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500">Ao longo da minha trajetória, percebi que muitas mulheres chegam à terapia com uma dor em comum: a dificuldade de se posicionar, de impor limites, de dizer o que sentem e o que desejam sem culpa, sem medo de rejeição ou de perder o outro. Muitas vezes, são mulheres que se colocam sempre em segundo lugar, que sustentam relações desgastantes, que sentem que dão muito e recebem pouco, e que não conseguem entender por que repetem certos padrões.</p>
                                <p data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500">Meu trabalho clínico é ajudar essas mulheres a compreenderem sua própria história, suas relações e a forma como se colocam no mundo. A terapia, nesse processo, não é sobre dar conselhos ou dizer o que você deve fazer, mas sobre te ajudar a construir uma posição mais consciente, mais firme e mais verdadeira nas suas relações e na sua vida.</p>
                                <p data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500">Acredito em um processo terapêutico que promove autonomia emocional, fortalecimento interno e a possibilidade de construir relações mais saudáveis, onde você não precise se abandonar para manter o outro por perto.</p>
                            </div>
                            <div data-aos="fade-right" data-aos-duration="1500" data-aos-delay="500" className='w-full flex gap-1 lg:gap-5 justify-between md:justify-evenly lg:justify-start text-sm lg:text-xs text-nowrap'>
                                <div className='w-min flex items-center gap-3 p-2 px-4 bg-[rgb(245,195,221)] text-[rgb(107,91,110)] rounded-full'>
                                    <FiBookOpen className='size-3.5 text-[rgb(203,99,140)]' />
                                    <span className=''>Atendimento Online</span>
                                </div>
                                <div className='w-min flex items-center gap-3 p-2 px-4 bg-[rgb(245,195,221)] text-[rgb(107,91,110)] rounded-full'>
                                    <RiVerifiedBadgeLine className='size-3.5 text-[rgb(203,99,140)]' />
                                    <span className=''>CRP 04/80685</span>
                                </div>
                            </div>
                        </div>
                        <div className='py-6'>
                            <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="300" className='lg:w-min lg:text-nowrap flex flex-col items-center justify-center lg:justify-normal'>
                                <img src="/sophia.jpg" className='rounded-full h-35 lg:h-45 w-35 lg:w-45 border-3 border-[rgb(245,195,221)] mb-2' />
                                <h6 className='font-playfair font-semibold text-lg'>Sophia Leopoldino</h6>
                                <span className='font-inter text-xs font-medium text-[rgb(188,65,111)]'>Psicóloga Clínica · CRP 04/80685</span>
                            </div>
                            <div data-aos="fade-left" data-aos-duration="1500" data-aos-delay="600" className='bg-[rgb(253,242,246)] border-l-4 border-[rgb(224,148,181)] p-6 mt-8 rounded-r-lg'>
                                <span className='font-playfair italic text-xl'>"Nunca somos tão indefesos contra o sofrimento como quando amamos."</span>
                                <p className='pt-4 font-inter text-[rgb(107,91,110)] text-sm'>— Sigmund Freud</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default About
