import React from 'react'

import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

function Hero() {
    return (
        <>
            <section className='relative min-h-screen flex items-center overflow-hidden bg-[rgb(255,249,251)]'>
                <div className='px-6 py-24 flex flex-col gap-6'>
                    <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Psicóloga Clínica · CRP 04/80685</span>
                    <h1 className='font-playfair font-bold text-2xl text-[rgb(44,42,46)]'>Você sabe o que sente.</h1>
                    <p className='font-inter text-[rgb(107,91,110)]'>
                        Mas, nas relações, nem sempre consegue sustentar isso sem medo de perder o outro.
                        <br /><br />
                        A terapia pode ser um espaço para compreender melhor esses padrões e construir formas mais seguras de se posicionar nas suas relações.
                    </p>
                    <button className='flex w-full items-center justify-center p-3 rounded-full gap-4 font-inter text-white bg-[rgb(175,34,85)]'>
                        <FaWhatsapp />
                        <span>Agendar Minha sessão</span>
                        <FaArrowRight className='size-3' />
                    </button>
                    <div className="relative flex items-center justify-center h-110 overflow-visible mt-10">
                        {blobs.map((blob, index) => (
                            <div
                                key={index}
                                className={`bg-pink-200/40 mix-blend-multiply ${blob.className}`}
                            />
                        ))}
                        <img src="/sophia.png" className='absolute h-85 rounded-b-[50%]' />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Hero

const blobs = [
    {
        className: "absolute top-[80px] left-[10px] w-[90px] h-[142px] -rotate-9 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[27px] w-[160px] h-[200px] rotate-78 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[5px] right-[10px] w-[90px] h-[172px] -rotate-24 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute top-[141px] right-[20px] w-[168px] h-[258px] rotate-31 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[62px] left-[20px] w-[126px] h-[158px] -rotate-90 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
    {
        className: "absolute bottom-[-20px] right-[120px] w-[100px] h-[162px] -rotate-64 [border-radius:54%_46%_51%_49%_/_49%_49%_51%_51%]",
    },
]