import React from "react";
import avatarImg from "../../assets/imge.png";
import TextChange from "../TextChange";
import resumePdf from "../../assets/Resume/rajchaudhari_resume.pdf";

const Home = () => {
  return (
    <section
      id="Home"
      className="
        flex flex-col-reverse md:flex-row 
        items-center justify-center
        px-8 md:px-20 
        pt-20 md:pt-28 
        min-h-screen
        gap-16
        bg-[#191716]        /* MAIN BACKGROUND */
        text-[#e0e2db]      /* LIGHT TEXT */
      "
    >
      {/* Left Section */}
      <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-3xl md:text-6xl font-bold leading-tight tracking-tight text-[#e6af2e]">
          {/* Yellow heading */}
          <TextChange />
        </h1>

        <p className="text-sm md:text-xl text-[#e0e2db]/80 leading-relaxed">
        Fullstack Developer focused on creating clean, scalable, and user-friendly web apps using React, Tailwind, Java, .NET, and SQL databases. I love turning ideas into impactful digital experiences.
        </p>

        {/* Resume Button */}
        <a
          href={resumePdf}
          download="RajChaudhari_Resume.pdf"
          className="
            mt-5 
            inline-flex 
            items-center 
            justify-center
            bg-[#e6af2e]         /* ACCENT BUTTON */
            text-[#191716]       /* DARK TEXT */
            px-6 md:px-8 
            py-3 md:py-4
            rounded-xl 
            font-semibold 
            shadow-lg 
            hover:bg-[#c8961f]   /* DARKER YELLOW HOVER */
            hover:scale-105
            transition-all 
            duration-300
            text-sm md:text-lg
          "
        >
          Download Resume
        </a>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <div
          className="
            relative 
            rounded-full 
            w-64 h-64 md:w-96 md:h-96 
            bg-gradient-to-br from-[#e6af2e]/30 via-[#e0e2db]/10 to-[#191716]/50
            flex items-center justify-center
            shadow-2xl
            animate-floating
          "
        >
          <img
            src={avatarImg}
            alt="Avatar"
            className="w-64 md:w-[28rem] drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
