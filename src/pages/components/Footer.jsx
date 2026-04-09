import React from 'react'

import { RiShieldCheckLine, RiTiktokLine } from "react-icons/ri";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { GrLocation } from "react-icons/gr";

function Footer() {
    return (
        <>
            <footer className='relative flex flex-col gap-10 pt-20 bg-[rgb(253,242,246)] p-6 font-inter'>
                <div>
                    <h6 className='text-xl font-playfair font-semibold'>Sophia Leopoldino</h6>
                    <div className='flex flex-col text-[rgb(107,91,110)] py-4'>
                        <span>Psicóloga Clínica</span>
                        <span>CRP 04/80685</span>
                    </div>
                    <span className='w-min flex items-center gap-3 text-xs text-nowrap p-2 px-4 bg-[rgb(245,195,221)] text-[rgb(107,91,110)] rounded-full'>
                        <RiShieldCheckLine className='size-3.5 text-[rgb(203,99,140)]' />
                        Atendimento sigiloso
                    </span>
                </div>
                <div>
                    <ul className='text-xs font-semibold tracking-widest uppercase text-[rgb(44,42,46)]'>Contato</ul>
                    {/* WhatsApp */}
                    <li className='list-none flex items-center gap-3.5 py-3.5'>
                        <FaWhatsapp className='text-[rgb(203,99,140)] size-5' />
                        <a href="#" className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>(31) 99621-1328</a>
                    </li>
                    {/* Email */}
                    <li className='list-none flex items-center gap-3.5'>
                        <MdOutlineEmail className='text-[rgb(203,99,140)] size-5' />
                        <a href="#" className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>sophialeopoldino@outlook.com</a>
                    </li>
                    {/* Localidade */}
                    <li className='list-none flex items-center gap-3.5 py-3.5'>
                        <GrLocation className='text-[rgb(203,99,140)] size-5' />
                        <a href="#" className='text-[rgb(107,91,110)]'>Belo Horizonte, MG</a>
                    </li>
                </div>
                <div>
                    <ul className='text-xs font-semibold tracking-widest uppercase text-[rgb(44,42,46)]'>Redes Sociais</ul>
                    {/* Instagram */}
                    <li className='list-none flex items-center gap-3.5 py-3.5'>
                        <FaInstagram className='text-[rgb(203,99,140)] size-5' />
                        <a href="#" className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>@psi.sophialeopoldino</a>
                    </li>
                    {/* TikTok */}
                    <li className='list-none flex items-center gap-3.5'>
                        <RiTiktokLine className='text-[rgb(203,99,140)] size-5' />
                        <a href="#" className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>@psi.sophialeopoldino</a>
                    </li>
                </div>
                <span className='text-[rgb(107,91,110)] text-[13px]'>Conteúdo sobre saúde mental, autoconhecimento e bem-estar emocional para mulheres.</span>
                <div className='py-6 border-t-2 border-[rgb(203,99,140)]/50 text-center text-[rgb(107,91,110)] text-[12px]'>
                    <p>&copy; 2026 Sophia Leopoldino. Todos os direitos reservados</p>
                    <p>Desenvolvido por <a href="https://cronx-oficial.vercel.app/" className='hover:text-[rgb(203,99,140)] border-b'>CRONX</a></p>
                </div>
            </footer>
        </>
    )
}

export default Footer
