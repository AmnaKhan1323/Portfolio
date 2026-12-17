import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { logo, menu, close } from "../../assets";

const Navbar = () => {
  const [active, setActive] = useState<string | null>();
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll);

    const navbarHighlighter = () => {
      const sections = document.querySelectorAll("section[id]");

      sections.forEach((current) => {
        const sectionId = current.getAttribute("id");
        // @ts-ignore
        const sectionHeight = current.offsetHeight;
        const sectionTop =
          current.getBoundingClientRect().top - sectionHeight * 0.2;

        if (sectionTop < 0 && sectionTop + sectionHeight > 0) {
          setActive(sectionId);
        }
      });
    };

    window.addEventListener("scroll", navbarHighlighter);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", navbarHighlighter);
    };
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } fixed top-0 z-20 flex w-full items-center py-5 transition-all duration-300 ${
        scrolled ? "nav-glass" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            window.scrollTo(0, 0);
          }}
        >
          <img src={logo} alt="logo" className="h-9 w-9 object-contain" />
          <p className="flex cursor-pointer text-[18px] font-bold text-[#4a2438] ">
            Amna <span className="text-[#ec5f92] ml-1">Khan</span>
          </p>
        </Link>

        <ul className="hidden list-none flex-row items-center gap-10 sm:flex">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.id ? "text-[#4a2438]" : "text-secondary"
              } cursor-pointer text-[18px] font-medium transition-colors duration-300 hover:text-[#4a2438]`}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
          <li>
            <a
              href="https://drive.google.com/file/d/14sVRvaANmYIOSxOwj7GXlyNPXw6td10u/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-full border border-[#ec5f92] px-5 py-2 text-[14px] font-semibold text-[#4a2438] transition-all duration-300 hover:bg-[#ec5f92]/10"
            >
              Resume ↓
            </a>
          </li>
          <li>
            <a
              href="https://github.com/AmnaKhan1323"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-full bg-[#ec5f92] px-5 py-2 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#d6336c] hover:shadow-lg hover:shadow-[#ec5f92]/20"
            >
              GitHub ↗
            </a>
          </li>
        </ul>

        <div className="flex flex-1 items-center justify-end sm:hidden">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="h-[28px] w-[28px] object-contain"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } black-gradient absolute right-0 top-20 z-10 mx-4 my-2 min-w-[140px] rounded-xl p-6`}
          >
            <ul className="flex flex-1 list-none flex-col items-start justify-end gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins cursor-pointer text-[16px] font-medium ${
                    active === nav.id ? "text-[#4a2438]" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
              <li>
                <a
                  href="https://drive.google.com/file/d/14sVRvaANmYIOSxOwj7GXlyNPXw6td10u/view?usp=drivesdk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins cursor-pointer text-[16px] font-medium text-[#4a2438]"
                >
                  Resume ↓
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/AmnaKhan1323"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-poppins cursor-pointer text-[16px] font-medium text-[#ec5f92]"
                >
                  GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
