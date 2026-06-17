import React from 'react'

import { RiShieldCheckLine, RiTiktokLine } from "react-icons/ri";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { GrLocation } from "react-icons/gr";

function Footer() {
    return (
        <>
            <footer className='relative bg-[rgb(253,242,246)] px-6 md:px-12 xl:px-20 pt-20 pb-8 font-inter'>
                <div className='max-w-[1400px] mx-auto'>
                    <div className='grid gap-12 md:grid-cols-2 lg:grid-cols-4 pb-14'>

                        {/* Marca */}
                        <div data-reveal>
                            <h6 className='font-playfair text-2xl text-[rgb(44,42,46)]'>Sophia Leopoldino</h6>
                            <p className='text-[rgb(107,91,110)] text-sm mt-3 leading-relaxed'>
                                Psicóloga Clínica<br />CRP 04/80685
                            </p>
                            <span className='mt-5 w-min inline-flex items-center gap-2 text-xs text-nowrap py-2 px-4 border border-[rgb(224,148,181)]/50 text-[rgb(107,91,110)] rounded-full'>
                                <RiShieldCheckLine className='size-3.5 text-[rgb(188,65,111)]' />
                                Atendimento sigiloso
                            </span>
                        </div>

                        {/* Navegação */}
                        <nav data-reveal style={{ '--reveal-delay': '70ms' }} className='flex flex-col gap-3.5'>
                            <p className='text-[11px] font-semibold tracking-[0.2em] uppercase text-[rgb(188,65,111)]'>Navegação</p>
                            {navLinks.map((link) => (
                                <a key={link.href} href={link.href}
                                    className='link-underline w-min text-nowrap text-[rgb(44,42,46)] hover:text-[rgb(188,65,111)] transition-colors'>
                                    {link.label}
                                </a>
                            ))}
                        </nav>

                        {/* Contato */}
                        <div data-reveal style={{ '--reveal-delay': '140ms' }} className='flex flex-col gap-3.5'>
                            <p className='text-[11px] font-semibold tracking-[0.2em] uppercase text-[rgb(188,65,111)]'>Contato</p>
                            <a href="https://wa.me/5531996211328" target="_blank" rel="noopener noreferrer"
                                className='flex items-center gap-3 text-[rgb(44,42,46)] hover:text-[rgb(188,65,111)] transition-colors'>
                                <FaWhatsapp className='text-[rgb(188,65,111)] size-[18px] shrink-0' />
                                (31) 99621-1328
                            </a>
                            <a href="mailto:sophialeopoldino@outlook.com" target="_blank" rel="noopener noreferrer"
                                className='flex items-center gap-3 text-[rgb(44,42,46)] hover:text-[rgb(188,65,111)] transition-colors break-all'>
                                <MdOutlineEmail className='text-[rgb(188,65,111)] size-[18px] shrink-0' />
                                sophialeopoldino@outlook.com
                            </a>
                            <span className='flex items-center gap-3 text-[rgb(107,91,110)]'>
                                <GrLocation className='text-[rgb(188,65,111)] size-[18px] shrink-0' />
                                Belo Horizonte, MG
                            </span>
                        </div>

                        {/* Redes Sociais */}
                        <div data-reveal style={{ '--reveal-delay': '210ms' }} className='flex flex-col gap-3.5'>
                            <p className='text-[11px] font-semibold tracking-[0.2em] uppercase text-[rgb(188,65,111)]'>Redes Sociais</p>
                            <a href="https://www.instagram.com/psi.sophialeopoldino" target="_blank" rel="noopener noreferrer"
                                className='flex items-center gap-3 text-[rgb(44,42,46)] hover:text-[rgb(188,65,111)] transition-colors'>
                                <FaInstagram className='text-[rgb(188,65,111)] size-[18px] shrink-0' />
                                @psi.sophialeopoldino
                            </a>
                            <a href="https://www.tiktok.com/@psi.sophialeopoldino" target="_blank" rel="noopener noreferrer"
                                className='flex items-center gap-3 text-[rgb(44,42,46)] hover:text-[rgb(188,65,111)] transition-colors'>
                                <RiTiktokLine className='text-[rgb(188,65,111)] size-[18px] shrink-0' />
                                @psi.sophialeopoldino
                            </a>
                            <span className='text-[rgb(107,91,110)] text-[13px] leading-relaxed max-w-xs mt-1'>
                                Conteúdo sobre saúde mental, autoconhecimento e bem-estar emocional para mulheres.
                            </span>
                        </div>
                    </div>

                    <div className='hairline' />

                    <div className='pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-[rgb(107,91,110)] text-[12px]'>
                        <p>&copy; 2026 Sophia Leopoldino. Todos os direitos reservados.</p>
                        <p>Desenvolvido pela <a href="https://hyzor.vercel.app/" target="_blank" rel="noopener noreferrer" className='text-[rgb(188,65,111)] link-underline'>HYZOR</a></p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer

const navLinks = [
    { href: "#SobreMim", label: "Sobre Mim" },
    { href: "#ParaQuem", label: "Para Quem" },
    { href: "#ComoFunciona", label: "Como Funciona" },
    { href: "#FAQ", label: "FAQ" },
]
