import React, { useEffect, useState } from 'react'

import { HiMenu, HiOutlineX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";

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

    // bloqueia scroll + sinaliza profundidade (escala do .page-shell)
    useEffect(() => {
        document.body.style.overflow = navMenuAberto ? 'hidden' : '';
        document.body.classList.toggle('menu-open', navMenuAberto);
        return () => {
            document.body.style.overflow = '';
            document.body.classList.remove('menu-open');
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
            <header className={`fixed w-full z-2000 px-6 md:px-12 xl:px-20 transition-all duration-500 ${isScrolled
                ? "py-3 bg-[rgb(255,249,251)]/85 backdrop-blur-md border-b border-[rgb(224,148,181)]/25"
                : "py-5 bg-transparent border-b border-transparent"
                }`}>
                <div className='flex items-center justify-between'>
                    {/* Marca */}
                    <a href="#" className='flex items-baseline gap-2 group'>
                        <span className='font-playfair text-xl font-semibold tracking-tight text-[rgb(44,42,46)]'>Sophia Leopoldino</span>
                        <span className='hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[rgb(188,65,111)] translate-y-[-2px]' />
                    </a>

                    {/* Navegação desktop */}
                    <nav className='hidden lg:flex items-center gap-10'>
                        {menuItems.map((menu) => (
                            <a
                                key={menu.href}
                                href={menu.href}
                                className='nav-link font-inter text-[13px] tracking-wide text-[rgb(107,91,110)] hover:text-[rgb(44,42,46)] transition-colors duration-300'>
                                {menu.span}
                            </a>
                        ))}
                    </nav>

                    {/* CTA desktop */}
                    <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                        target="_blank"
                        rel="noopener noreferrer"
                        className='btn-premium hidden lg:inline-flex items-center gap-2.5 text-[13px] tracking-wide text-white bg-[rgb(175,34,85)] rounded-full py-2.5 px-6 hover:cursor-pointer'>
                        <FaWhatsapp className='size-4' />
                        <span>Agendar sessão</span>
                    </a>

                    {/* Hambúrguer mobile */}
                    <button
                        className='block lg:hidden text-[rgb(44,42,46)]'
                        onClick={toggleMenu}
                        aria-expanded={navMenuAberto}
                        aria-label="Abrir menu"
                    >
                        {navMenuAberto ? (
                            <HiOutlineX className='size-6 transition-all duration-300' />
                        ) : (
                            <HiMenu className='size-6 transition-all duration-300' />
                        )}
                    </button>
                </div>
            </header>

            {/* Menu mobile */}
            <div
                className={`fixed top-0 z-1900 w-full pt-20 pb-6 px-6 bg-[rgb(255,249,251)]/95 backdrop-blur-md border-b border-[rgb(224,148,181)]/30 shadow-[0_24px_60px_-30px_rgb(188,65,111,0.45)] lg:hidden transition-all duration-400 ${navMenuAberto
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                <ul className="flex flex-col">
                    {menuItems.map((menu, index) => (
                        <li key={menu.href} onClick={toggleMenu} className='border-b border-[rgb(224,148,181)]/25'>
                            <a href={menu.href} className='flex items-center justify-between py-4 font-inter text-[rgb(44,42,46)]'>
                                <span>{menu.span}</span>
                                <span className='section-index'>{String(index + 1).padStart(2, '0')}</span>
                            </a>
                        </li>
                    ))}
                    <li className='pt-6'>
                        <a href="https://wa.me/5531996211328?text=Ol%C3%A1%20Dra.%20Sophia%2C%20gostaria%20de%20agendar%20uma%20consulta%20de%20psicoterapia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className='btn-premium flex w-full items-center justify-center gap-2.5 py-3.5 rounded-full font-inter text-white bg-[rgb(175,34,85)] hover:cursor-pointer'>
                            <FaWhatsapp />
                            <span>Agendar sessão</span>
                        </a>
                    </li>
                </ul>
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
