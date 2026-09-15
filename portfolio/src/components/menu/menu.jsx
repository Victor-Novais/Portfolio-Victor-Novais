import './menu.css';
import home from '../../assets/home.png';
import list from '../../assets/list.png';
import email from '../../assets/email.png';
import skills from '../../assets/skills.png';
import user from '../../assets/user.png';

export default function Menu() {
    return (
        <nav className="dock-menu">
            <ul className="dock-list">
                <li className="dock-item">
                    <a href="#home" aria-label="Início">
                        <img className="dock-icon" src={home} alt="Início" />
                        <span className="dock-tooltip">Início</span>
                    </a>
                </li>
                <li className="dock-item">
                    <a href="#about" aria-label="Sobre mim">
                        <img className="dock-icon" src={user} alt="Sobre mim" />
                        <span className="dock-tooltip">Sobre mim</span>
                    </a>
                </li>
                <li className="dock-item">
                    <a href="#skills" aria-label="Habilidades">
                        <img className="dock-icon" src={skills} alt="Habilidades" />
                        <span className="dock-tooltip">Habilidades</span>
                    </a>
                </li>
                <li className="dock-item">
                    <a href="#portfolio" aria-label="Portfólio">
                        <img className="dock-icon" src={list} alt="Portfólio" />
                        <span className="dock-tooltip">Portfólio</span>
                    </a>
                </li>
                <li className="dock-item">
                    <a href="#contact" aria-label="Contato">
                        <img className="dock-icon" src={email} alt="Contato" />
                        <span className="dock-tooltip">Contato</span>
                    </a>
                </li>
            </ul>
        </nav>
    );
}
