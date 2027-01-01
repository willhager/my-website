import "./Hero.css"

import {
  FaFileArrowDown,
  FaGithub,
  FaLinkedin,
  FaGoogleScholar,
  FaEnvelope,
} from 'react-icons/fa6';

function Hero({content}) {
    let iconMap = {
        download: <FaFileArrowDown className="hero-icon" />,
        github: <FaGithub className="hero-icon" />,
        linkedin: <FaLinkedin className="hero-icon" />,
        scholar: <FaGoogleScholar className="hero-icon" />,
        email: <FaEnvelope className="hero-icon" />,
    };
    return (
        <div className="hero">
            <p className="hero-above">{content.above}</p>
            {content.main &&<h1 className="hero-main">{content.main}</h1>}
            <p className="hero-sub">{content.sub}</p>
            {content.sub2 && <p className="hero-sub">{content.sub2}</p>}
            <div className="hero-button-row">
                {content.buttonRow && content.buttonRow.map((button, index) => {
                                let iconName = button.icon;
                                let icon = iconMap[iconName];
                                return (
                                    <a className="hero-button" href={button.link} index={index} target="_blank" rel="noreferrer">{icon}    {button.text}</a>
                                )
                            })}
            </div>
        </div>
    )
}

export default Hero;