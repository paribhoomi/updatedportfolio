import React, { useEffect, useState } from 'react';

const Hero = () => {
  // Text that will appear with typing effect
  const fullText = 'Front End Developer Machine Learning Enthusiast';

  // Text currently displayed on screen
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let currentIndex = 0;

    // Types one character every 100ms
    const typingInterval = setInterval(() => {
      // Stop once the full text is typed
      if (currentIndex > fullText.length) {
        clearInterval(typingInterval);
        return;
      }

      setDisplayText(fullText.slice(0, currentIndex));
      currentIndex++;
    }, 100);

    // Cleanup when component unmounts
    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center
                 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900
                 relative overflow-hidden"
    >
      {/* Space background */}
     <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
      backgroundImage: 
      "url('https://media.giphy.com/media/RHIKETUlUINYvV7CAO/giphy.gif')",
      }}
     />

{/* Dark overlay */}
<div className="absolute inset-0 bg-black/60" />


      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white">
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Pari 
          </span>
        </h1>

        {/* Typing text */}
        <div className="text-2xl md:text-4xl text-cyan-400 mb-8 h-12">
          {displayText}
          <span className="animate-pulse">|</span>
        </div>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Crafting beautiful, functional, and user-friendly digital experiences
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() =>
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white
                       px-8 py-3 rounded-full font-semibold
                       hover:shadow-lg hover:scale-105 transition-all"
          >
            View My Work
          </button>

          <button
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="border-2 border-cyan-400 text-cyan-400
                       px-8 py-3 rounded-full font-semibold
                       hover:bg-cyan-400 hover:text-white transition-all"
          >
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
