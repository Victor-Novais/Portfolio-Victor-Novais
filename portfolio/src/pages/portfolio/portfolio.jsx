import "./portfolio.css";
import list from "../../assets/list.png";
import desktopMockup from "../../assets/mk7-front.png";
import mobileMockup from "../../assets/mk3-left.png";

export default function Portfolio() {
  return (
    <article className="hero-portfolio">
      <div className="hero-tag">
        <img src={list} alt="Portfólio" />
        <span>Portfólio</span>
      </div>

      <h2 className="portfolio-title">
        Projeto <span className="highlight-text">Destaque</span>
      </h2>

      <div className="portfolio-featured">
        {/* MOCKUPS */}
        <div className="mockup-area">
          <img src={desktopMockup} className="mockup-desktop" alt="Visualização no computador" />
          <img src={mobileMockup} className="mockup-mobile" alt="Visualização no celular" />
        </div>

        {/* INFORMAÇÕES */}
        <div className="portfolio-info">
          <h3 className="project-name">Mídias por Vick</h3>

          <p className="project-description">
            Landing page moderna focada em produção audiovisual,
            com storytelling visual forte e experiência responsiva
            para mobile e desktop.
          </p>

          <ul className="project-tags">
            <li>React</li>
            <li>GSAP</li>
            <li>CSS</li>
            <li>UI/UX</li>
          </ul>

          <div className="portfolio-buttons">
            <a
              href="https://midias-porvickk.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Ver Projeto
            </a>

            <a
              href="https://github.com/Victor-Novais"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
