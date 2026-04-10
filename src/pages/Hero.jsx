import React from 'react'

import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

function Hero() {
    return (
        <>
            <section className='relative min-h-screen xl:h-screen flex items-center overflow-hidden bg-[rgb(255,249,251)]'>
                <div className='px-6 py-24 xl:py-0 lg:items-center md:px-20 lg:px-20 xl:px-40 lg:grid lg:grid-cols-2 xl:gap-32'>
                    <div className='flex flex-col gap-6'>
                        <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Psicóloga Clínica · CRP 04/80685</span>
                        <h1 className='font-playfair font-bold text-3xl lg:text-[44px] text-[rgb(44,42,46)]'>Você sabe o que sente.</h1>
                        <p className='font-inter text-[rgb(107,91,110)] leading-8 text-[17px] lg:pr-16'>
                            Mas, nas relações, nem sempre consegue sustentar isso sem medo de perder o outro.
                            <br /><br />
                            A terapia pode ser um espaço para compreender melhor esses padrões e construir formas mais seguras de se posicionar nas suas relações.
                        </p>
                        <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className='flex w-full items-center justify-center p-3 rounded-full gap-4 font-inter text-white bg-[rgb(175,34,85)]'>
                            <FaWhatsapp />
                            <span>Agendar Minha sessão</span>
                            <FaArrowRight className='size-3' />
                        </a>
                    </div>
                    <div className="relative flex items-center justify-center h-110 overflow-visible mt-10 lg:mt-0">
                        {blobs.map((blob, index) => (
                            <div
                                key={index}
                                className={`bg-pink-200/40 mix-blend-multiply ${blob.className}`}
                            />
                        ))}
                        <img src="/sophia.png" className='absolute h-85 xl:h-full rounded-b-[50%]' />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero

const blobs = [
    {
        className: "absolute top-[80px] left-[10px] md:left-[130px] w-[90px] lg:w-[150px] h-[142px] lg:h-[162px] -rotate-9 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[27px] lg:top-[-20px] w-[160px] lg:w-[180px] h-[200px] lg:h-[300px] rotate-78 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[5px] right-[10px] md:right-[120px] w-[90px] lg:w-[130px] h-[172px] lg:h-[200px] -rotate-24 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[141px] right-[20px] md:right-[90px] w-[168px] lg:w-[248px] h-[258px] rotate-31 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[62px] lg:bottom-[1px] left-[20px] md:left-[90px] lg:left-[70px] w-[126px] w-[156px] h-[158px] lg:h-[226px] -rotate-90 lg:-rotate-75 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[-20px] lg:bottom-[-95px] right-[120px] md:right-[270px] lg:right-[160px] w-[100px] lg:w-[140px] h-[162px] lg:h-[250px] lg -rotate-64 lg:-rotate-75 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
]