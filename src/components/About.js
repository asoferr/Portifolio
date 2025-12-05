import React from 'react';
import eu from './img/eu.jpg';


const About = () => {
    return (
        <section id="sobre-mim" className="sobre-mim section-padding">
            <div className="container">
                <h3 className="section-title">👱🏻‍♀️ Sobre Mim</h3>
                <div className="content-wrapper">
                    <div className="text-content">
                        <p>
                            Minha paixão está na intersecção entre o <strong>pixel perfeito</strong> e o <strong>código otimizado</strong>. 
                            Busco sempre soluções que sejam visualmente atraentes e tecnicamente robustas, criando experiências 
                            digitais que encantam usuários e geram resultados reais para negócios.
                        </p>
                        <p>
                            Com formação em <strong>Desenvolvimento Front-end</strong> e <strong>UI/UX Design</strong>, 
                            combino habilidades técnicas e criativas para transformar ideias em produtos digitais de alta qualidade. 
                            Acredito que um bom design não é apenas bonito, mas funcional, acessível e centrado no usuário.
                        </p>
                        <div className="skills">
                            <span className="skill-tag design">
                                <i className="fas fa-palette"></i> UI/UX Design
                            </span>
                            <span className="skill-tag dev">
                                <i className="fas fa-code"></i> Desenvolvimento Frontend
                            </span>
                            <span className="skill-tag tool">
                                <i className="fab fa-figma"></i> Figma
                            </span>
                            <span className="skill-tag design">
                                <i className="fas fa-layer-group"></i> Design System
                            </span>
                            <span className="skill-tag dev">
                                <i className="fab fa-js"></i> JavaScript
                            </span>
                            <span className="skill-tag tool">
                                <i className="fab fa-react"></i> React
                            </span>
                            <span className="skill-tag dev">
                                <i className="fab fa-html5"></i> HTML5
                            </span>
                            <span className="skill-tag dev">
                                <i className="fab fa-css3-alt"></i> CSS3
                            </span>
                        </div>
                    </div>

                    <div className="image-placeholder">
                        <img 
                            src={eu} 
                            alt="Sofia Alcântara - Desenvolvedora Front-end e UI/UX Designer" 
                            className="foto-perfil"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;