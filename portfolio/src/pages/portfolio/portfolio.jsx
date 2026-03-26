import "./portfolio.css";
import list from "../../assets/list.png";
import desktopMockup from "../../assets/mk7-front.png";
import mobileMockup from "../../assets/mk3-left.png";

export default function Portfolio() {
  return (
    <section className="hero-portfolio">

      <h4 className="hero-h4-portfolio">
        <img src={list} alt="" />
        <i>portfolio</i>
      </h4>

      <header className="header-skills">
        Projeto <span className="span-text-about">Destaque</span>
      </header>

      <div className="portfolio-featured">

        {/* MOCKUPS */}
        <div className="mockup-area">
          <img src={desktopMockup} className="mockup-desktop" />
          <img src={mobileMockup} className="mockup-mobile" />
        </div>

        {/* TEXTO */}
        <div className="portfolio-info">
          <h3>Mídias por Vick</h3>

          <p>
            Landing page moderna focada em produção audiovisual,
            com storytelling visual forte e experiência responsiva
            para mobile e desktop.
          </p>

          <ul className="skill-project">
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
    </section>
  );
}