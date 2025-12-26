import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ activeSection }) => {
  // Controls mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Tracks whether user has scrolled down
  const [hasScrolled, setHasScrolled] = useState(false);

  // Update header style based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Navigation labels (map-friendly)
  const navigationItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  // Scroll smoothly to section and close mobile menu
  const scrollToSection = (sectionName) => {
    const sectionId = sectionName.toLowerCase();
    const sectionElement = document.getElementById(sectionId);

    sectionElement?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`
        fixed top-0 z-50 w-full transition-all duration-300
        ${hasScrolled
          ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'}
      `}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Portfolio
          </div>

          {/* Desktop navigation */}
          <div className="hidden md:flex space-x-8">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.toLowerCase();

              return (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`
                    transition-colors duration-300
                    ${isActive ? 'text-cyan-400' : 'text-gray-300'}
                    hover:text-cyan-400
                  `}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            {navigationItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="
                  block w-full text-left py-2
                  text-gray-300 hover:text-cyan-400
                  transition-colors
                "
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
