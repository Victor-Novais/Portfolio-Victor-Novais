import "./about.css";
import user from "../../assets/user.png";

export default function About() {
    return (
        <article className="hero-about">
            <div className="hero-tag">
                <img src={user} alt="Sobre mim" />
                <span>Sobre mim</span>
            </div>
            
            <h2 className="about-title">
                Todo grande projeto começa com uma ideia e o esforço dedicado para torná-la <span className="highlight-text">realidade</span>.
            </h2>
            
            <p className="about-description">
                Como estudante apaixonado por desenvolvimento de software, estou sempre em busca de novas
                oportunidades para aprender e aplicar conhecimentos em projetos reais. Desde o início da minha
                jornada acadêmica, trabalhei em diversos projetos, desde sistemas de controle até interfaces web
                responsivas, sempre com o objetivo de transformar ideias em soluções práticas e funcionais.
            </p>
        </article>
    );
}
