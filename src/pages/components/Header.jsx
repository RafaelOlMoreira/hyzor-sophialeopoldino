import React, { useEffect, useState, useRef } from 'react'

import { HiMenu, HiOutlineX } from "react-icons/hi";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";

function Header() {

    const [navMenuAberto, setNavMenuAberto] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    const toggleMenu = () => setNavMenuAberto((s) => !s)

    // mudar efeito ao sair do topo
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 10)
        window.addEventListener("scroll", onScroll)
        onScroll()
        return () => window.removeEventListener("scroll", onScroll)
    }, [])


    // bloqueia scroll
    useEffect(() => {
        document.body.style.overflow = navMenuAberto ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [navMenuAberto]);

    // fecha com ESC
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') setNavMenuAberto(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <>
            <header className={`fixed w-full z-2000 px-6 md:px-20 xl:px-40 py-4.5 lg:py-3 h-16 ${isScrolled
                ? "bg-[rgb(255,249,251)] border-[rgb(188,65,111)]/30 border-b transition-colors duration-300"
                : "bg-transparent"
                }`}>
                <div className='flex items-center justify-between lg:justify-center lg:text-sm lg:font-inter'>
                    <h1 className='font-playfair text-lg font-semibold lg:mr-auto'>Sophia Leopoldino</h1>
                    <div className='hidden lg:flex lg:absolute lg:gap-8 text-[rgb(107,91,110)]'>
                        {menuItems.map((menu) => (
                            <ul>
                                <li>
                                    <a href={menu.href} className='hover:text-[rgb(107,91,110)] text-[rgb(44,42,46)]'>
                                        {menu.span}
                                    </a>
                                </li>
                            </ul>
                        ))}
                    </div>
                    <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className='hidden lg:flex w-min text-nowrap items-center justify-center p-2.5 px-6 rounded-full gap-2.5 font-inter text-white bg-[rgb(175,34,85)] hover:cursor-pointer hover:drop-shadow-xl duration-300'>
                        <FaWhatsapp />
                        <span>Agendar sessão</span>
                    </a>
                    <button
                        className='block lg:hidden'
                        onClick={toggleMenu}
                        aria-expanded={navMenuAberto}
                    >
                        {navMenuAberto ? (
                            <HiOutlineX className='size-6 transition-all duration-300' />
                        ) : (
                            <HiMenu className='size-6 transition-all duration-300' />
                        )}
                    </button>
                </div>
            </header>

            <div
                className={`fixed top-15 z-2000 w-full bg-[rgb(255,249,251)] border-[rgb(188,65,111)]/50 border-b shadow-lg lg:hidden ${navMenuAberto
                    ? "opacity-100 pointer-events-auto transition-all duration-300"
                    : "opacity-0 pointer-events-none transition-all duration-300"
                    }`}
            >
                <div className="px-6 py-4">
                    <ul className="space-y-3">
                        {menuItems.map((menu) => (
                            <li onClick={toggleMenu} className='flex border-b border-[rgb(188,65,111)]/30 pb-4'>
                                <a href={menu.href} className='hover:text-[rgb(107,91,110)] text-[rgb(44,42,46)] w-full'>
                                    {menu.span}
                                </a>
                            </li>
                        ))}
                        <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className='flex w-full items-center justify-center p-3 rounded-full gap-2.5 font-inter text-white bg-[rgb(175,34,85)] hover:cursor-pointer hover:drop-shadow-2xl'>
                            <FaWhatsapp />
                            <span>Agendar sessão</span>
                        </a>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Header

const menuItems = [
    {
        href: "#SobreMim",
        span: "Sobre Mim",
    },
    {
        href: "#ParaQuem",
        span: "Para Quem",
    },
    {
        href: "#ComoFunciona",
        span: "Como Funciona",
    },
    {
        href: "#FAQ",
        span: "FAQ",
    },
]