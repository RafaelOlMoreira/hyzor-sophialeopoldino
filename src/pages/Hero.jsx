import React from 'react'
import AOS from 'aos';

import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

function Hero() {
    return (
        <>
            <section className='relative min-h-screen xl:h-screen flex items-center overflow-hidden bg-[rgb(255,249,251)]'>
                <div className='px-6 py-24 xl:py-0 lg:items-center md:px-20 lg:px-20 xl:px-40 lg:grid lg:grid-cols-2 xl:gap-32'>
                    <div className='flex flex-col gap-6'>
                        <span data-aos="fade-right" data-aos-duration="1000" className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Psicóloga Clínica · CRP 04/80685</span>
                        <h1 data-aos="fade-right" data-aos-duration="1000" className='font-playfair font-bold text-3xl lg:text-[44px] text-[rgb(44,42,46)]'>Você sabe o que sente.</h1>
                        <p data-aos="fade-right" data-aos-duration="1000" className='font-inter text-[rgb(107,91,110)] leading-8 text-[17px] lg:pr-16'>
                            Mas, nas relações, nem sempre consegue sustentar isso sem medo de perder o outro.
                            <br /><br />
                            A terapia pode ser um espaço para compreender melhor esses padrões e construir formas mais seguras de se posicionar nas suas relações.
                        </p>
                        <a data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300" href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className='flex w-full items-center justify-center p-3 rounded-full gap-4 font-inter text-white bg-[rgb(175,34,85)]'>
                            <FaWhatsapp />
                            <span>Agendar minha sessão</span>
                            <FaArrowRight className='size-3' />
                        </a>
                    </div>
                    <div data-aos="fade-down" data-aos-duration="2000" className="relative flex items-center h-110 overflow-visible mt-10 lg:mt-0">
                        {blobs.map((blob, index) => (
                            <div
                                key={index}
                                className={`bg-pink-200/40 mix-blend-multiply ${blob.className}`}
                            />
                        ))}
                        <img src="/sophia.png" className='absolute left-1/2 top-1/2 h-85 xl:h-full rounded-b-[50%] -translate-x-1/2 -translate-y-1/2' />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero

const blobs = [
    {
        className: "absolute top-[120px] md:top-[160px] lg:top-[70px] xl:top-[50px] left-[40px] md:left-[150px] lg:left-[110px] xl:left-[120px] w-[90px] xl:w-[150px] h-[142px] xl:h-[162px] -rotate-9 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[27px] lg:top-[100px] xl:top-[120px] left-[115px] md:left-[200px] lg:left-[64px] xl:left-[60px] w-[160px] lg:w-[180px] h-[200px] lg:h-[300px] rotate-75 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[10px] right-[60px] md:right-[168px] lg:right-[75px] xl:right-[40px] w-[90px] lg:w-[130px] h-[172px] lg:h-[200px] lg:-rotate-55 -rotate-30 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[141px] right-[20px] md:right-[105px] lg:right-[20px] w-[168px] xl:w-[248px] h-[258px] rotate-31 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[62px] lg:bottom-[-20px] xl:bottom-[-60px] left-[20px] md:left-[90px] xl:left-[60px] w-[126px] w-[156px] h-[158px] lg:h-[226px] -rotate-90 lg:-rotate-75 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[-20px] md:bottom-[-15px] lg:bottom-[-20px] xl:bottom-[-95px] right-[135px] md:left-[205px] xl:right-[90px] w-[100px] xl:w-[140px] h-[162px] xl:h-[250px] -rotate-75 lg:-rotate-120 xl:-rotate-109 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
]