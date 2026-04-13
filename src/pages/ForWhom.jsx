import React, { useEffect, useState } from 'react'

import { LuRefreshCw } from "react-icons/lu";
import { RiUserVoiceLine, RiChat1Line, RiHeartLine, RiScalesLine } from "react-icons/ri";
import { FiShield } from "react-icons/fi";
import { PiMagnifyingGlassBold } from "react-icons/pi";

import { HiMiniArrowLongRight } from "react-icons/hi2";

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const media = window.matchMedia("(max-width: 768px)");

        const update = () => setIsMobile(media.matches);
        update();

        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    return isMobile;
}


function ForWhom() {

    const isMobile = useIsMobile();

    useEffect(() => {
        AOS.init({
            duration: 700,
            once: true,
        });
    }, []);

    const getAosAnimation = (index) => {
        if (!isMobile) return "fade-right";
        return index % 2 === 0 ? "fade-left" : "fade-right";
    };

    return (
        <>
            <section id='ParaQuem' className='scroll-m-15 bg-[rgb(253,242,246)] p-6 md:p-0 md:py-26 py-20'>
                <div className='text-center'>
                    <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]' data-aos="fade-right" data-aos-duration="1000">Para Quem é a Psicoterapia</span>
                    <h1 className='font-playfair font-bold text-[28px] lg:text-[34px] text-[rgb(44,42,46)] lg:pt-5' data-aos="fade-right" data-aos-duration="1000">A terapia pode ser para você que:</h1>
                </div>
                <div className='pt-10 lg:pt-14 flex flex-col gap-5 lg:grid md:grid-cols-2 xl:grid-cols-3 md:px-20 xl:px-52'>
                    {card.map((card, index) => (
                        <div key={card.title}
                            data-aos={getAosAnimation(index)}
                            data-aos-duration={isMobile ? "500" : "900"}
                            data-aos-delay="50"
                            className='bg-white space-y-5 p-6 rounded-xl border border-[rgb(245,195,221)] font-inter'>
                            <div className='flex items-center text-[rgb(188,65,111)] text-sm uppercase font-bold gap-4'>
                                {card.icon}
                                <span>{card.title}</span>
                            </div>
                            <p className='pr-6'>{card.text}</p>
                        </div>
                    ))}
                </div>
                <div className='pt-4 lg:pt-10 flex justify-center'>
                    <a data-aos="fade-up"
                        data-aos-duration="1500"
                        href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20conversar%20sobre%20a%20psicoterapia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className='flex items-center  text-[rgb(188,65,111)] text-[15px] border-b border-dotted gap-1 hover:cursor-pointer'>
                        Não encontrou sua situação? Vamos conversar <HiMiniArrowLongRight className='mt-1' />
                    </a>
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