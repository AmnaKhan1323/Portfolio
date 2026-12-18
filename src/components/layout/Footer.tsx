const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary border-t border-[#915EFF]/10">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-16">
        {/* Top section */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div>
            <h3 className="text-[24px] font-bold text-white">
              Amna <span className="text-[#915EFF]">Khan</span>
            </h3>
            <p className="text-secondary mt-1 text-[14px]">
              Full-Stack Software Engineer · Creator, Code with Amna
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-8">
            <a href="#about" className="footer-link text-[14px]">
              About
            </a>
            <a href="#work" className="footer-link text-[14px]">
              Experience
            </a>
            <a href="#projects" className="footer-link text-[14px]">
              Projects
            </a>
            <a href="#achievements" className="footer-link text-[14px]">
              Achievements
            </a>
            <a href="#contact" className="footer-link text-[14px]">
              Contact
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/AmnaKhan1323"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#915EFF]/20 transition-all duration-300 hover:border-[#915EFF] hover:bg-[#915EFF]/10"
              aria-label="GitHub"
            >
              <svg className="h-5 w-5 fill-[#aaa6c3] transition-colors hover:fill-white" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/amna-khan-38843b204"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#915EFF]/20 transition-all duration-300 hover:border-[#915EFF] hover:bg-[#915EFF]/10"
              aria-label="LinkedIn"
            >
              <svg className="h-5 w-5 fill-[#aaa6c3] transition-colors hover:fill-white" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="mailto:amnakhan1323690@gmail.com"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#915EFF]/20 transition-all duration-300 hover:border-[#915EFF] hover:bg-[#915EFF]/10"
              aria-label="Email"
            >
              <svg className="h-5 w-5 fill-[#aaa6c3] transition-colors hover:fill-white" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-[#915EFF]/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-secondary text-[13px]">
              © {currentYear} Amna Khan. All rights reserved.
            </p>
            <p className="text-secondary text-[13px]">
              Built with React.js, Three.js & TailwindCSS |{" "}
              <a
                href="https://linkedin.com/in/amna-khan-38843b204"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#915EFF] hover:underline"
              >
                LinkedIn
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/AmnaKhan1323"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#915EFF] hover:underline"
              >
                GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
