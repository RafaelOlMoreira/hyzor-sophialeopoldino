import React from 'react'

import { LuRefreshCw } from "react-icons/lu";
import { RiUserVoiceLine, RiChat1Line, RiHeartLine, RiScalesLine } from "react-icons/ri";
import { FiShield } from "react-icons/fi";
import { PiMagnifyingGlassBold } from "react-icons/pi";

import { HiMiniArrowLongRight } from "react-icons/hi2";

function ForWhom() {
    return (
        <>
            <section id='ParaQuem' className='scroll-m-20 bg-[rgb(253,242,246)] px-6 md:px-12 xl:px-20 py-24 lg:py-36'>
                <div className='max-w-[1400px] mx-auto'>

                    {/* Cabeçalho */}
                    <div className='flex flex-col items-center text-center'>
                        <span data-reveal className='eyebrow eyebrow-center'>Para Quem é a Psicoterapia</span>
                        <h2 data-reveal style={{ '--reveal-delay': '80ms' }}
                            className='display font-medium text-[2rem] md:text-[2.7rem] lg:text-[3.1rem] text-[rgb(44,42,46)] mt-6 max-w-2xl'>
                            A terapia pode ser para você que:
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className='mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
                        {card.map((item, index) => (
                            <div key={item.title}
                                data-reveal
                                style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
                                className='card-premium bg-white border border-[rgb(224,148,181)]/35 rounded-2xl p-7'>
                                <div className='flex items-center justify-between'>
                                    <span className='flex items-center justify-center size-11 rounded-full bg-[rgb(253,242,246)] text-[rgb(188,65,111)]'>
                                        {item.icon}
                                    </span>
                                    <span className='section-index'>{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <h3 className='font-playfair text-lg text-[rgb(44,42,46)] mt-6'>{item.title}</h3>
                                <p className='font-inter text-[15px] text-[rgb(107,91,110)] leading-relaxed mt-2.5'>{item.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Link de apoio */}
                    <div className='mt-14 flex justify-center'>
                        <a data-reveal
                            href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20conversar%20sobre%20a%20psicoterapia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className='link-arrow inline-flex items-center gap-2 font-inter text-[15px] text-[rgb(188,65,111)] hover:cursor-pointer'>
                            <span className='link-underline'>Não encontrou sua situação? Vamos conversar</span>
                            <HiMiniArrowLongRight className='size-4' />
                        </a>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ForWhom

const card = [
    {
        icon: <LuRefreshCw className='size-5' />,
        title: "Adaptação Excessiva",
        text: "Sente que se adapta demais nas relações"
    },
    {
        icon: <RiUserVoiceLine className='size-5' />,
        title: "Dificuldade de se posicionar",
        text: "Tem dificuldade de se posicionar"
    },
    {
        icon: <FiShield className='size-5' />,
        title: "Fuga de conflitos",
        text: "Evita conflitos com medo do que pode acontecer depois"
    },
    {
        icon: <RiChat1Line className='size-5' />,
        title: "Dificuldade de se expressar",
        text: "Pensa muito antes de dizer o que sente"
    },
    {
        icon: <RiHeartLine className='size-5' />,
        title: "Medo de perder o vínculo",
        text: "Tem medo de desagradar, ser mal interpretado ou perder o vínculo"
    },
    {
        icon: <RiScalesLine className='size-5' />,
        title: "Desequilíbrio nas relações",
        text: "Sente que dá mais do que recebe nas relações"
    },
    {
        icon: <PiMagnifyingGlassBold className='size-5' />,
        title: "Autoconhecimento",
        text: "Quer entender melhor seus padrões emocionais"
    },
]
