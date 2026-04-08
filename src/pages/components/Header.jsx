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
            <header className={`fixed w-full z-2000 px-6 py-4.5 h-16 ${isScrolled
                ? "bg-[rgb(255,249,251)] border-[rgb(188,65,111)]/30 border-b transition-colors duration-300"
                : "bg-transparent"
                }`}>
                <div className='flex items-center justify-between'>
                    <h1 className='font-playfair text-lg font-semibold'>Sophia Leopoldino</h1>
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
                        <button className='flex w-full items-center justify-center p-3 rounded-full gap-2.5 font-inter text-white bg-[rgb(175,34,85)]'>
                            <FaWhatsapp />
                            <span>Agendar sessão</span>
                        </button>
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