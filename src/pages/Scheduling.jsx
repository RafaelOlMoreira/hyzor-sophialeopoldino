import React from 'react'

import { FaWhatsapp } from "react-icons/fa";
import { HiMiniArrowLongRight } from "react-icons/hi2";

function Scheduling() {
    return (
        <>
            <section className='relative overflow-hidden bg-[rgb(175,34,85)] px-6 py-24 lg:py-36 text-center'>
                {/* brilho suave decorativo */}
                <div aria-hidden='true'
                    className='pointer-events-none absolute inset-0'
                    style={{ background: 'radial-gradient(60% 60% at 50% 0%, rgb(255 255 255 / 0.16), transparent 70%)' }} />

                <div className='relative z-10 max-w-2xl mx-auto flex flex-col items-center'>
                    <span data-reveal className='inline-flex items-center gap-4 font-inter text-[11px] font-medium tracking-[0.3em] uppercase text-white/80'>
                        <span className='h-px w-8 bg-white/50' />
                        Agendamento
                        <span className='h-px w-8 bg-white/50' />
                    </span>

                    <h2 data-reveal style={{ '--reveal-delay': '80ms' }}
                        className='display font-medium text-[2.1rem] md:text-[3rem] lg:text-[3.4rem] text-white mt-7'>
                        Pronta para dar o primeiro passo?
                    </h2>

                    <p data-reveal style={{ '--reveal-delay': '150ms' }}
                        className='font-inter text-white/85 leading-[1.8] text-[16.5px] mt-6'>
                        Entre em contato pelo WhatsApp. Responderei em até 24h.
                    </p>

                    <a data-reveal style={{ '--reveal-delay': '230ms' }}
                        href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className='btn-premium inline-flex items-center gap-3 mt-10 py-4 px-9 rounded-full bg-white text-[rgb(175,34,85)] font-inter font-semibold text-[16px]'>
                        <FaWhatsapp className='size-5' />
                        <span>Falar pelo WhatsApp</span>
                        <HiMiniArrowLongRight className='size-4' />
                    </a>
                </div>
            </section>
        </>
    )
}

export default Scheduling
