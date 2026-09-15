import React, { useRef } from 'react';
import emailjs from 'emailjs-com';
import './contact.css';
import contactIcon from '../../assets/cifrao-com-luz.png';

export default function Contact() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm('service_0ssdu99', 'template_ujjvhrv', form.current, 'L8uXOpbeHZBCt9ixH')
            .then((result) => {
                alert('Mensagem enviada com sucesso!');
                form.current.reset();
            }, (error) => {
                alert('Erro ao enviar mensagem, tente novamente.');
            });
    };

    return (
        <article className="hero-contact">
            <div className="hero-tag">
                <img src={contactIcon} alt="Contato" />
                <span>Contato</span>
            </div>

            <h2 className="contact-title">
                Entre em <span className="highlight-text">Contato!</span>
            </h2>
            <h3 className="contact-email-subtitle">victornovais1337@gmail.com</h3>

            <form ref={form} onSubmit={sendEmail} className="contact-form">
                <div className="form-row">
                    <div className="input-group">
                        <label htmlFor="full-name">Nome completo <sup>*</sup></label>
                        <input type="text" name="fullName" id="full-name" placeholder="Seu nome completo" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email <sup>*</sup></label>
                        <input type="email" name="email" id="email" placeholder="Seu endereço de email" required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="input-group">
                        <label htmlFor="phone-number">Telefone <span>(opcional)</span></label>
                        <input type="text" name="phoneNumber" id="phone-number" placeholder="Seu número de telefone" />
                    </div>
                    <div className="input-group">
                        <label htmlFor="budget">Seu orçamento <span>(opcional)</span></label>
                        <input type="number" name="budget" id="budget" placeholder="Orçamento para o projeto" />
                    </div>
                </div>

                <div className="input-group full-width">
                    <label htmlFor="message">Mensagem</label>
                    <textarea name="message" id="message" placeholder="Escreva sua mensagem aqui..."></textarea>
                </div>

                <div className="submit-btn-wrap">
                    <button className="theme-btn-form" name="submit" type="submit">Enviar Mensagem</button>
                </div>
            </form>
        </article>
    );
}
