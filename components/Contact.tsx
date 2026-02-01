
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate backend submission to Node/Express endpoint
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Let's build something <span className="text-indigo-400">extraordinary</span> together.
          </h2>
          <p className="text-slate-400 text-lg mb-12">
            I'm currently looking for full-time opportunities or freelance projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mr-4 group-hover:bg-indigo-600 transition-colors">
                <i className="fas fa-envelope text-white"></i>
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Email Me</p>
                <a href="mailto:hello@devportfolio.com" className="text-white hover:text-indigo-400 font-semibold transition-colors">srivallir16@gmail.com</a>
              </div>
            </div>
            
            <div className="flex items-center group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mr-4 group-hover:bg-indigo-600 transition-colors">
                <i className="fab fa-linkedin-in text-white"></i>
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Connect</p>
                <a href="#" className="text-white hover:text-indigo-400 font-semibold transition-colors">linkedin.com/in/Srivalli R</a>
              </div>
            </div>
            
            <div className="flex items-center group">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mr-4 group-hover:bg-indigo-600 transition-colors">
                <i className="fab fa-github text-white"></i>
              </div>
              <div>
                <p className="text-slate-400 text-sm uppercase font-bold tracking-widest">Check Code</p>
                <a href="#" className="text-white hover:text-indigo-400 font-semibold transition-colors">github.com/srivallirachuri</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-0">
          <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 p-8 rounded-2xl shadow-xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-300 text-xs font-bold uppercase mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-700 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-xs font-bold uppercase mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-700 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-300 text-xs font-bold uppercase mb-2">Subject</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full bg-slate-700 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                placeholder="Project Inquiry"
              />
            </div>
            <div>
              <label className="block text-slate-300 text-xs font-bold uppercase mb-2">Your Message</label>
              <textarea
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-slate-700 border-none rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none resize-none"
                placeholder="Tell me about your project..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-lg font-bold text-white transition-all transform active:scale-95 ${
                status === 'success' 
                  ? 'bg-green-500 hover:bg-green-600' 
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isSubmitting ? (
                <i className="fas fa-circle-notch fa-spin mr-2"></i>
              ) : status === 'success' ? (
                <i className="fas fa-check mr-2"></i>
              ) : (
                <i className="fas fa-paper-plane mr-2"></i>
              )}
              {isSubmitting ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
            </button>
            
            <p className="text-center text-[10px] text-slate-500">
              Form integration via Node.js/Express backend simulation.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
