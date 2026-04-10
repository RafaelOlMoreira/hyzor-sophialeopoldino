import React from 'react'

import { RiShieldCheckLine, RiTiktokLine } from "react-icons/ri";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { GrLocation } from "react-icons/gr";

function Footer() {
    return (
        <>
            <footer className='relative pt-20 bg-[rgb(253,242,246)] p-6 md:px-20 xl:px-40 font-inter'>
                <div className='flex flex-col gap-6 lg:gap-0 lg:grid lg:grid-cols-3 lg:pb-10'>
                    <div className=''>
                        <h6 className='text-xl font-playfair font-semibold'>Sophia Leopoldino</h6>
                        <div className='text-[rgb(107,91,110)] py-4'>
                            <span className='block'>Psicóloga Clínica</span>
                            <span>CRP 04/80685</span>
                        </div>
                        <span className='w-min flex items-center gap-3 text-xs text-nowrap p-2 px-4 bg-[rgb(245,195,221)] text-[rgb(107,91,110)] rounded-full'>
                            <RiShieldCheckLine className='size-3.5 text-[rgb(203,99,140)]' />
                            Atendimento sigiloso
                        </span>
                    </div>
                    <div className='flex flex-col gap-3'>
                        <ul className='text-xs font-semibold tracking-widest uppercase text-[rgb(44,42,46)]'>Contato</ul>
                        {/* WhatsApp */}
                        <li className='list-none flex items-center gap-3.5'>
                            <FaWhatsapp className='text-[rgb(203,99,140)] size-5' />
                            <a href="https://wa.me/5531996211328"
                                target="_blank"
                                rel="noopener noreferrer"
                                className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>(31) 99621-1328</a>
                        </li>
                        {/* Email */}
                        <li className='list-none flex items-center gap-3.5'>
                            <MdOutlineEmail className='text-[rgb(203,99,140)] size-5' />
                            <a href="mailto:sophialeopoldino@outlook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>sophialeopoldino@outlook.com</a>
                        </li>
                        {/* Localidade */}
                        <li className='list-none flex items-center gap-3.5'>
                            <GrLocation className='text-[rgb(203,99,140)] size-5' />
                            <a href="#" className='text-[rgb(107,91,110)]'>Belo Horizonte, MG</a>
                        </li>
                    </div>
                    <div className='flex flex-col gap-3'>
                        <ul className='text-xs font-semibold tracking-widest uppercase text-[rgb(44,42,46)]'>Redes Sociais</ul>
                        {/* Instagram */}
                        <li className='list-none flex items-center gap-3.5'>
                            <FaInstagram className='text-[rgb(203,99,140)] size-5' />
                            <a href="https://www.instagram.com/psi.sophialeopoldino"
                                target="_blank"
                                rel="noopener noreferrer"
                                className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>@psi.sophialeopoldino</a>
                        </li>
                        {/* TikTok */}
                        <li className='list-none flex items-center gap-3.5'>
                            <RiTiktokLine className='text-[rgb(203,99,140)] size-5' />
                            <a href="https://www.tiktok.com/@psi.sophialeopoldino"
                                target="_blank"
                                rel="noopener noreferrer"
                                className='w-full text-[rgb(44,42,46)] hover:cursor-pointer hover:text-[rgb(203,99,140)]'>@psi.sophialeopoldino</a>
                        </li>
                        <span className='text-[rgb(107,91,110)] text-[13px] lg:pt-2 lg:max-w-xs'>Conteúdo sobre saúde mental, autoconhecimento e bem-estar emocional para mulheres.</span>
                    </div>
                </div>
                <div className='pt-6 mt-6 border-t-2 border-[rgb(203,99,140)]/50 text-center text-[rgb(107,91,110)] text-[12px]'>
                    <p>&copy; 2026 Sophia Leopoldino. Todos os direitos reservados</p>
                    <p>Desenvolvido por <a href="https://cronx-oficial.vercel.app/" className='hover:text-[rgb(203,99,140)] border-b'>CRONX</a></p>
                </div>
            </footer>
        </>
    )
}

export default Footer
