
import React from 'react';
import { EDUCATION } from '../constants';

const EducationSection: React.FC = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-900 mb-10 flex items-center">
        <i className="fas fa-graduation-cap text-indigo-600 mr-4"></i>
        Education
      </h2>
      <div className="space-y-8">
        {EDUCATION.map((edu, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                <p className="text-indigo-600 font-semibold">{edu.institution}</p>
              </div>
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase">
                {edu.year}
              </span>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 mb-2">Key Core Subjects</h4>
              <div className="flex flex-wrap gap-2">
                {edu.subjects.map((sub, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-50 border border-slate-100 rounded text-xs text-slate-600">
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
        
        <div className="p-6 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl text-white shadow-lg">
          <h3 className="text-lg font-bold mb-2">Self-Taught & Certifications</h3>
          <p className="text-indigo-100 text-sm mb-4 italic">
            "Learning doesn't stop with a degree. I constantly upgrade my skills via platforms like Udemy, Coursera, and official documentation."
          </p>
          <div className="flex flex-wrap gap-2">

            <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase">AWS Basics</span>
            <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase">MySQL</span>
            <span className="bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase">Full Stack Open</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;
