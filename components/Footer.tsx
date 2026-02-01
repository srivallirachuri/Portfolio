
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-2xl font-bold text-indigo-600 tracking-tighter uppercase">Dev.Portfolio</span>
            <p className="text-slate-500 text-sm mt-2">
              Crafting robust solutions for the modern web.
            </p>
          </div>
          
          <div className="flex space-x-6">
            <a href="https://github.com/srivallirachuri" className="text-slate-400 hover:text-indigo-600 transition-colors">
              <i className="fab fa-github text-xl"></i>
            </a>
            <a href="https://www.linkedin.com/in/srivalli-r-011b30365?utm_source=share_via&utm_content=profile&utm_medium=member_android>" className="text-slate-400 hover:text-indigo-600 transition-colors">
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=srivallir16@gmail.com" className="text-slate-400 hover:text-indigo-600 transition-colors">
              <i className="fas fa-envelope text-xl"></i>
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-100 text-center md:text-left md:flex md:justify-between items-center text-slate-400 text-xs">
          <p>© {currentYear} Rachuri V D S Vivarjitha Devi. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0 justify-center">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
