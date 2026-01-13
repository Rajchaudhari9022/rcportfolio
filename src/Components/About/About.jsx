import React from "react";
import AboutImg from "../../assets/about.jpg";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <section
      id="About"
      className="
        w-full 
        px-8 md:px-20 
        py-20 
        pt-32
        flex flex-col md:flex-row 
        items-center 
        justify-between 
        gap-16
        bg-[#191716]          /* Background */
        text-[#e0e2db]        /* Light Text */
      "
    >
      {/* Left Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <div
          className="
            bg-gradient-to-br from-[#e6af2e]/40 via-[#e0e2db]/15 to-[#191716]/50
            rounded-3xl p-6 
            shadow-2xl 
            backdrop-blur-xl 
            border border-[#e0e2db]/10
            hover:scale-105 transition-all duration-500
          "
        >
          <img
            src={AboutImg}
            alt="About"
            className="w-64 md:w-96 drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Right Content */}
      <div className="w-full md:w-1/2 space-y-8">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#e6af2e]">
          About Me
        </h2>

        <p className="text-[#e0e2db]/80 md:text-lg leading-relaxed">
I’m Raj, a passionate Full-Stack Developer focused on building clean, scalable, and user-friendly web applications. I work with React js, Tailwind, Bootstrap, Java,.NET, and databases like MySQL and SQL Server to create impactful web solutions.         
        </p>

        {/* Features */}
        <div className="space-y-6">

          {/* Item 1 */}
          <div className="flex items-start gap-4 group">
            <IoArrowForward
              size={30}
              className="text-[#e6af2e] group-hover:translate-x-2 transition-all"
            />
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-[#e6af2e]">
                Fullstack Developer
              </h3>
              <p className="text-[#e0e2db]/70 text-sm md:text-base">
                Building complete applications from UI to database with
                smooth performance & modern best practices.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex items-start gap-4 group">
            <IoArrowForward
              size={30}
              className="text-[#e6af2e] group-hover:translate-x-2 transition-all"
            />
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-[#e6af2e]">
                Database Designer
              </h3>
              <p className="text-[#e0e2db]/70 text-sm md:text-base">
               Hands-on experience with SQL server and MySQL, including designing efficient database schemas, writing optimized queries, and managing data for real-world applications.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex items-start gap-4 group">
            <IoArrowForward
              size={30}
              className="text-[#e6af2e] group-hover:translate-x-2 transition-all"
            />
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-[#e6af2e]">
                Backend Engineer
              </h3>
              <p className="text-[#e0e2db]/70 text-sm md:text-base">
                I develop secure and reliable REST APIs, authentication systems, and backend logic using C# and Java (Spring Boot), following clean architecture and  best practices.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
