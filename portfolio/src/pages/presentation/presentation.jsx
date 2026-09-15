import "./presentation.css";
import home from "../../assets/home.png";

export default function Presentation() {
    return (
        <article className="hero-presentation">
            <div className="hero-tag">
                <img src={home} alt="Início" />
                <span>Início</span>
            </div>
            
            <h1 className="hero-title">
                Olá! Sou <span className="highlight-name">Victor Novais</span>,<br/>
                desenvolvedor full-stack.
            </h1>
            
            <p className="hero-description">
                Minha formação em Engenharia de Software pela Universidade 
                Católica do Salvador e o curso de Desenvolvedor Full Stack pela Cubos Academy me deram uma 
                base sólida em tecnologias como React, Node.js, Java, SQL, e muito mais.
            </p>
        </article>
    );
}
