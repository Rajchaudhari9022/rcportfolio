import React, { useState } from "react";
import { RiMenu2Line, RiCloseLine } from "@remixicon/react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#191716]/80 backdrop-blur-md shadow-md px-8 md:px-20 py-4 flex justify-between items-center text-[#e0e2db]">
      
      {/* Logo */}
      <span className="text-xl font-bold tracking-wide text-[#e6af2e]">
       <a href="#"> Portfolio</a>
      </span>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10 text-lg font-medium">
        <a href="#About">
          <li className="hover:text-[#e6af2e] transition">About</li>
        </a>
        <a href="#Skills">
          <li className="hover:text-[#e6af2e] transition">Skills</li>
        </a>
        <a href="#Projects">
          <li className="hover:text-[#e6af2e] transition">Projects</li>
        </a>
        <a href="#Footer">
          <li className="hover:text-[#e6af2e] transition">Contact</li>
        </a>
      </ul>

      {/* Mobile Menu Button */}
      <button className="md:hidden text-[#e0e2db]" onClick={() => setOpen(!open)}>
        {open ? <RiCloseLine size={32} /> : <RiMenu2Line size={32} />}
      </button>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-[#191716]/95 backdrop-blur-lg border-t border-[#e0e2db]/20 px-6 py-6 text-center transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col gap-6 text-lg font-medium">
          <a onClick={() => setOpen(false)} href="#About">
            <li className="hover:text-[#e6af2e] transition">About</li>
          </a>
          <a onClick={() => setOpen(false)} href="#Skills">
            <li className="hover:text-[#e6af2e] transition">Skills</li>
          </a>
          <a onClick={() => setOpen(false)} href="#Projects">
            <li className="hover:text-[#e6af2e] transition">Projects</li>
          </a>
          <a onClick={() => setOpen(false)} href="#Footer">
            <li className="hover:text-[#e6af2e] transition">Contact</li>
          </a>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
