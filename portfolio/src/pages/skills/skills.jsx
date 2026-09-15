import "./skills.css";
import js from "../../assets/script-java.png";
import java from "../../assets/java.png";
import biblioteca from "../../assets/biblioteca.png";
import nodejs from "../../assets/nodejs.png";
import html from "../../assets/html-5.png";
import css from "../../assets/css-3.png";
import skills from "../../assets/skills.png";
import sql from "../../assets/servidor-sql.png";

export default function Skills() {
    const skillList = [
        { name: "JavaScript", icon: js },
        { name: "Java", icon: java },
        { name: "SQL", icon: sql },
        { name: "React", icon: biblioteca },
        { name: "Node.js", icon: nodejs },
        { name: "HTML", icon: html },
        { name: "CSS", icon: css }
    ];

    return (
        <article className="hero-skills">
            <div className="hero-tag">
                <img src={skills} alt="Habilidades" />
                <span>Habilidades</span>
            </div>
            
            <h2 className="skills-title">
                Minhas <span className="highlight-text">Habilidades</span>
            </h2>
            
            <div className="row-skills">
                {skillList.map((skill, index) => (
                    <div className="div-skill" key={index}>
                        <div className="skill-inner">
                            <img className="skill-icon" src={skill.icon} alt={skill.name} />
                        </div>
                        <p className="skill-name">{skill.name}</p>
                    </div>
                ))}
            </div>
        </article>
    );
}
