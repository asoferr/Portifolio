import React, { useState, useEffect } from 'react';

const Header = function() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = function() {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = function() {
        setIsMenuOpen(false);
    };

    useEffect(function() {
        const handleScroll = function() {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        const handleEsc = function(event) {
            if (event.keyCode === 27) {
                closeMenu();
            }
        };

        window.addEventListener('scroll', handleScroll);

        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
        } else {
            document.body.style.overflow = 'unset';
        }

        return function() {
            document.body.style.overflow = 'unset';
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isMenuOpen]);

    return React.createElement('header', { 
        className: 'header' + (isScrolled ? ' scrolled' : '')
    },
        React.createElement('div', { className: 'container' },
            React.createElement('a', { 
                href: '#', 
                className: 'logo',
                'aria-label': 'Voltar ao topo'
            }, 
                'Sofia Alcântara'
            ),
            React.createElement('button', { 
                className: 'menu-toggle' + (isMenuOpen ? ' active' : ''),
                'aria-label': isMenuOpen ? 'Fechar menu' : 'Abrir menu',
                'aria-expanded': isMenuOpen,
                onClick: toggleMenu
            },
                React.createElement('i', { 
                    className: 'fas ' + (isMenuOpen ? 'fa-times' : 'fa-bars'),
                    'aria-hidden': 'true'
                })
            ),
            React.createElement('nav', { 
                className: isMenuOpen ? 'nav-open' : '',
                'aria-label': 'Menu principal'
            },
                React.createElement('ul', { 
                    className: 'nav-menu' + (isMenuOpen ? ' active' : '')
                },
                    React.createElement('li', null,
                        React.createElement('a', { 
                            href: '#sobre-mim', 
                            onClick: closeMenu 
                        }, 
                            React.createElement('i', { className: 'fas fa-user' }),
                            ' Sobre Mim'
                        )
                    ),
                    React.createElement('li', null,
                        React.createElement('a', { 
                            href: '#projetos', 
                            onClick: closeMenu 
                        }, 
                            React.createElement('i', { className: 'fas fa-briefcase' }),
                            ' Projetos'
                        )
                    ),
                    React.createElement('li', null,
                        React.createElement('a', { 
                            href: '#contato', 
                            onClick: closeMenu 
                        }, 
                            React.createElement('i', { className: 'fas fa-envelope' }),
                            ' Contato'
                        )
                    )
                )
            )
        )
    );
};

export default Header;