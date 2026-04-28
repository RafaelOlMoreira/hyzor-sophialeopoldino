import React from 'react'

import { FaWhatsapp } from "react-icons/fa";

function Scheduling() {
    return (
        <>
            <section className='bg-linear-to-b from-[rgb(253,242,246)] to-[rgb(245,195,221)] py-20 lg:py-30 text-center'>
                <div data-aos="fade-up" data-aos-duration="1000">
                    <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Agendamento</span>
                    <h1 className='font-playfair font-bold text-[28px] lg:text-[38px] text-[rgb(44,42,46)] px-4 py-2'>Pronta para dar o primeiro passo?</h1>
                    <p className='font-inter text-[rgb(107,91,110)] leading-normal px-6 py-2'>Entre em contato pelo WhatsApp. Responderei em até 24h.</p>
                </div>
                <a data-aos="fade-up" data-aos-duration="1800"
                    href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                    target="_blank"
                    rel="noopener noreferrer"
                    className='flex w-min items-center mx-auto p-3 lg:p-5 px-9 lg:px-12 mt-10 rounded-full bg-[rgb(175,34,85)] text-white gap-4 text-nowrap'>
                    <FaWhatsapp className='lg:size-6' />
                    <span className='font-inter font-semibold lg:text-xl'>Falar pelo WhatsApp</span>
                </a>
            </section>
        </>
    )
}

export default Scheduling
