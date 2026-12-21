import { useState } from "react";
import skills from "../data/skills.json";

const categories = [
    "frontend",
    "backend",
    "version control",
    "design",
    "AI",
    "DevOps",
];

const BrandMask = ({ slug }) => {
    const url = `https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${slug}.svg`;
    return (
        <span
            aria-hidden="true"
            className="nb-icon"
            style={{
                WebkitMaskImage: `url(${url})`,
                maskImage: `url(${url})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
            }}
        />
    );
};

export const SkillsSection = () => {
    const [activeCategory, setActiveCategory] = useState(categories[0]);

    const filteredSkills = skills.filter(
        (skill) => skill.category === activeCategory
    );

    return (
        <div className="nb-skills">
            <div className="nb-skills-bubbles nb-scroll">
                {filteredSkills.map((skill) => (
                    <span key={skill.name} className="nb-bubble nb-bubble-skill">
            {skill.iconSlug && <BrandMask slug={skill.iconSlug} />}
                        <span>{skill.name}</span>
          </span>
                ))}

                {filteredSkills.length === 0 && (
                    <span
                        className="nb-bubble nb-bubble-skill"
                        style={{ gridColumn: "1 / -1", minHeight: "12cqh" }}
                    >
            No skills here yet.
          </span>
                )}
            </div>

            <div className="nb-cats">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`nb-cat${activeCategory === category ? " active" : ""}`}
                    >
                        {category}
                    </button>
                ))}
            </div>
        </div>
    );
};

export const SkillsBookPage = SkillsSection;