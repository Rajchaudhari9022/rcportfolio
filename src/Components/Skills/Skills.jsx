import React from "react";
import { FaCode, FaDatabase, FaTools } from "react-icons/fa";
import { RiStackLine } from "react-icons/ri";
import { TbWorldWww } from "react-icons/tb";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <FaCode size={28} />,
    skills: [
      "Java ",
      "C++",
      "JavaScript",
      "C#"
    ],
  },
  {
    title: "Web Technologies",
    icon: <TbWorldWww size={28} />,
    skills: ["HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    icon: <RiStackLine size={28} />,
    skills: ["Spring Boot","Hibernate","React js", "Bootstrap","ASP.net",],
  },
  {
    title: "Databases",
    icon: <FaDatabase size={28} />,
    skills: ["MySQL", "SQL Server",],
  },
  {
    title: "DevOps Tools & Platforms",
    icon: <FaTools size={28} />,
    skills: [
      "Eclipse",
      "VS Code",
      "Microsoft Visual Studio",
      "Figma",
      "Photoshop",
      "Postman",
      "Git",
      "GitHub",
    ],
  },
];

const Skills = () => {
  return (
    <section 
      id="Skills" 
      className="pt-32 p-10 md:p-24 bg-[#191716] text-[#e0e2db]"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#e6af2e]">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="
              bg-[#1f1b19] 
              border border-[#e0e2db]/10 
              p-6 rounded-2xl 
              shadow-lg 
              hover:shadow-yellow-500/20 
              hover:scale-[1.03] 
              transition-all 
              duration-300
            "
          >
            {/* Icon + Title */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#e6af2e]">{category.icon}</span>
              <h3 className="text-xl font-semibold text-[#e6af2e]">
                {category.title}
              </h3>
            </div>

            {/* Skill List */}
            <ul className="space-y-2 text-[#e0e2db]/80 text-sm md:text-base">
              {category.skills.map((skill, i) => (
                <li key={i} className="leading-relaxed">
                  • {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
