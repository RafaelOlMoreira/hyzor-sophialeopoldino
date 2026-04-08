import React from 'react'

import { FaWhatsapp } from "react-icons/fa";

function Scheduling() {
    return (
        <>
            <section className='bg-gradient-to-b from-[rgb(253,242,246)] to-[rgb(245,195,221)] py-20 text-center'>
                <span className='font-inter text-xs font-medium tracking-widest uppercase text-[rgb(188,65,111)]'>Agendamento</span>
                <h1 className='font-playfair font-bold text-[28px] text-[rgb(44,42,46)] px-4 py-2'>Pronta para dar o primeiro passo?</h1>
                <p className='font-inter text-[rgb(107,91,110)] leading-normal px-6 py-2'>Entre em contato pelo WhatsApp. Responderei em até 24h.</p>
                <a href="#">
                    <button className='flex w-min items-center justify-self-center p-3 px-9 mt-10 rounded-full bg-[rgb(175,34,85)] text-white gap-4 text-nowrap'>
                        <FaWhatsapp />
                        <span className='font-inter font-semibold'>Falar pelo WhatsApp</span>
                    </button>
                </a>
            </section>
        </>
    )
}

export default Scheduling
