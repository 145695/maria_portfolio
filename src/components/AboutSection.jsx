import { Download } from "lucide-react";

/* "about me" page */
export const AboutSection = () => (
    <div className="nb-about">
        <p>
            Hi, I'm Maria Boukhelfa. I'm an Intelligent Systems Engineer with a Master's
            degree, specializing in building end-to-end tech solutions — from web and
            mobile apps to AI-powered systems, agentic AI, and DevOps pipelines. I love
            turning complex problems into clean, working products.
        </p>
    </div>
);

const roles = ["web & mobile dev", "AI engineer", "software engineer"];

/* "main skills" page */
export const MainSkills = () => (
    <div className="nb-main-skills">
        <div className="nb-bubbles-roles">
            {roles.map((role) => (
                <span key={role} className="nb-bubble nb-bubble-role">
          {role}
        </span>
            ))}
        </div>

        <a
            href="/Maria-Boukhelfa-CV.pdf"
            download="Maria-Boukhelfa-CV.pdf"
            className="nb-pill nb-download"
        >
            download cv <Download size={14} />
        </a>
    </div>
);

export const AboutLeft = AboutSection;
export const MainSkillsRight = MainSkills;