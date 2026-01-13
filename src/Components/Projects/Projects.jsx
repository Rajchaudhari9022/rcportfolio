import React from "react";
import ProjectCard from "./ProjectCard";

// import your project images
import deptImg from "../../assets/dms.jpg";
import supermarketImg from "../../assets/smms.png";
import portfolioImg from "../../assets/port.png";

const Projects = () => {
  return (
    <section id="Projects" className="pt-32 p-10 md:p-24 bg-[#191716] text-[#e0e2db]">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#e6af2e]">
        Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
        <ProjectCard
          title="Department Management System"
          desc="A full-stack web app for adding, editing, and managing department details with secure backend APIs."
          used="React, Bootstrap, Java (Spring Boot), MySQL"
          image={deptImg}   // <-- image here
        />

        <ProjectCard
          title="Supermarket Management System"
          desc="Web-based system managing Product, Customer, Order, and Inventory data with automated billing and real-time stock updates."
          used="ASP.NET, C#, SQL Server"
          image={supermarketImg}  // <-- image here
        />

        <ProjectCard
          title="Personal Portfolio Website"
          desc="A fully responsive designer portfolio built using React and Tailwind, showcasing skills and projects."
          used="React, Tailwind"
          image={portfolioImg}  // <-- image here
        />
      </div>
    </section>
  );
};

export default Projects;
