
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
        <div className="relative mb-12 lg:mb-0">
          <img
            src="/images/profile.jpg"
            alt="Developer working"
            className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-600 rounded-2xl -z-10"></div>
        </div>
        
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 flex items-center">
            <span className="w-12 h-1 bg-indigo-600 mr-4 rounded-full"></span>
            About Me
          </h2>
          <div className="space-y-4 text-lg text-slate-600">
            <p>
              Hi, I'm <strong>Rachuri V D S Vivarjitha Devi</strong>, a motivated Junior Full-Stack Developer with a deep interest in building scalable, user-centric web applications. My journey into tech started during my university years where I fell in love with solving complex problems through code.
            </p>
            <p>
              I specialize in the <strong>MERN stack</strong> (MySQL, Express, React, Node) and have a strong foundation in <strong>Java</strong> backend basics. I believe in writing clean, modular code that is not only functional but also maintainable and efficient.
            </p>
            <p>
              My goal is to join a forward-thinking development team where I can contribute to meaningful projects, expand my technical expertise, and bridge the gap between frontend aesthetics and backend logic.
            </p>
          </div>
          
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-3xl font-bold text-indigo-600">4</span>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Projects Completed</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-3xl font-bold text-indigo-600">CSE</span>
              <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">B.Tech Holder</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
