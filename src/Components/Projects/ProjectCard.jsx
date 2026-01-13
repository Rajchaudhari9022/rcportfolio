import React from "react";

const ProjectCard = ({ title, desc, used, image, demoLink, codeLink }) => {
  return (
    <div className="bg-[#191716]/95 backdrop-blur-md w-full max-w-xs rounded-2xl shadow-lg shadow-black/70 hover:scale-105 transition-transform duration-300 overflow-hidden border border-[#e6af2e]/20">
      
      {/* Image */}
      <div className="relative group">
        <img
          className="w-full h-44 object-cover rounded-t-2xl group-hover:opacity-75 transition duration-300"
          src={image}  // <-- dynamic image
          alt={title}
        />
        <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-300"></span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-[#e6af2e] mb-2">{title}</h3>
        <p className="text-[#e0e2db] text-sm leading-relaxed mb-3">{desc}</p>
        <p className="text-[#c7c9c3] text-xs mb-4">
          <span className="font-semibold text-[#e6af2e]">Technologies:</span> {used}
        </p>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          {demoLink && (
            <a
              href={demoLink}
              className="flex-1 text-center bg-[#e6af2e]/90 py-2 rounded-xl text-sm font-semibold text-black hover:bg-[#e6af2e] transition duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Demo
            </a>
          )}
          {codeLink && (
            <a
              href={codeLink}
              className="flex-1 text-center bg-[#2e2b28]/80 py-2 rounded-xl text-sm font-semibold text-[#e0e2db] hover:bg-[#3b3733] transition duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
