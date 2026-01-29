'use client';

import { useState, useEffect } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Moon, Sun, Play, Sparkles, Zap, Code, TrendingUp, Menu, X } from 'lucide-react';
import AboutSection from '@/components/sections/AboutSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ContactSection from '@/components/sections/ContactSection';
import AnimatedBackground from '@/components/ui/AnimatedBackground';


export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleMouseMove = () => {
      setMousePosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const skills = [
    { icon: <Code className="h-5 w-5" />, text: "Full-Stack Development", color: "from-blue-400 to-cyan-400" },
    { icon: <TrendingUp className="h-5 w-5" />, text: "Crypto Trading", color: "from-green-400 to-emerald-400" },
    { icon: <Zap className="h-5 w-5" />, text: "Performance Optimization", color: "from-yellow-400 to-orange-400" },
  ];

  const stats = [
    { value: "50+", label: "Projects Delivered", delay: "0s" },
    { value: "3+", label: "Years Experience", delay: "0.2s" },
    { value: "99%", label: "Client Satisfaction", delay: "0.4s" },
    { value: "24/7", label: "Support Available", delay: "0.6s" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Animated Background - Simplified for cleaner look */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px]"
          style={{
            transform: `translate(${mousePosition.x * 0.005}px, ${mousePosition.y * 0.005}px)`,
          }}
        />

        {/* Soft Spotlight Effect */}
        <div
          className="absolute w-[800px] h-[800px] bg-gradient-radial from-blue-500/5 to-transparent rounded-full blur-3xl transition-all duration-700"
          style={{
            left: mousePosition.x - 400,
            top: mousePosition.y - 400,
          }}
        />
      </div>

      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}>
        {/* Rotating Edge Light */}
        {isScrolled && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            <div className="absolute -inset-[100%] opacity-30">
              <div className="absolute inset-0 animate-rotate-slow bg-[conic-gradient(from_0deg,transparent_0,transparent_40%,white_50%,transparent_60%,transparent_100%)]"
                style={{ maskImage: 'linear-gradient(to bottom, transparent 99%, black 100%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent 99%, black 100%)' }} />
            </div>
          </div>
        )}
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Portfolio
              </h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {['Home', 'About', 'Projects', 'Services', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative group text-gray-300 hover:text-white transition-colors duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Theme Toggle & Mobile Menu Button */}
            <div className="flex items-center space-x-4">


              {/* Hamburger Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6 text-white" />
                ) : (
                  <Menu className="h-6 w-6 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Redesigned for Clean Look */}
      <section id="home" className="relative z-10 pt-48 pb-32 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            {/* "Hello," text */}
            <p className="text-purple-500 font-medium mb-4 animate-fade-in text-lg">
              Hello,
            </p>

            {/* Main Headline */}
            <h1 className="text-5xl md:text-8xl font-bold mb-8 animate-fade-in-up text-white tracking-tight">
              I'm Francis.
            </h1>

            {/* Subtitle/Description */}
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up font-light" style={{ animationDelay: '0.3s' }}>
              I've spent <span className="text-white font-medium">3+ years</span> in software engineering, specializing in
              full-stack development and cryptocurrency trading. I build <span className="text-white font-medium">scalable applications</span> and
              develop <span className="text-white font-medium">profitable trading strategies</span> that deliver real results.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-20 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              <a href="#projects" className="px-10 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-200 transition-all duration-300 hover:scale-105 text-center">
                View My Work
              </a>

              <a href="#contact" className="px-10 py-4 border border-white/20 rounded-full font-semibold text-lg hover:bg-white/5 transition-all duration-300 hover:scale-105 text-center">
                Contact Me
              </a>
            </div>

            {/* Video/Image Placeholder */}
            <div className="relative aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-fade-in-up group" style={{ animationDelay: '0.7s' }}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072"
                alt="Workspace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform duration-300">
                  <Play className="h-8 w-8 text-white fill-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Placeholder sections for existing components */}
      <div className="relative z-10">
        {/* These would be your existing sections */}
        <div className="py-20 text-center text-gray-500">
          <AboutSection />
        </div>
        <div className="py-20 text-center text-gray-500">
          <ProjectsSection />
        </div>
        <div className="py-20 text-center text-gray-500">
          <ServicesSection />
        </div>
        <div className="py-20 text-center text-gray-500">
          <ContactSection />
        </div>
      </div>

      {/* Modern Footer */}
      <footer className="relative z-10 bg-black/50 backdrop-blur-sm border-t border-white/10">
        <div className="container mx-auto px-6 py-16">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Portfolio
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Crafting digital experiences that drive results and trading strategies that maximize returns.
              </p>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Web Development', 'Mobile Apps', 'Cloud Solutions', 'Crypto Trading', 'Consulting'].map((service, index) => (
                  <li key={index}>
                    <a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Blog', 'Case Studies', 'Documentation', 'API Reference', 'Support'].map((resource, index) => (
                  <li key={index}>
                    <a href="#" className="hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block">
                      {resource}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-white font-semibold mb-4">Connect</h4>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  {[
                    { icon: <Github className="h-5 w-5" />, href: "https://github.com/Odhisika", label: "GitHub" },
                    { icon: <Linkedin className="h-5 w-5" />, href: "https://linkedin.com", label: "LinkedIn" },
                    { icon: <Mail className="h-5 w-5" />, href: "mailto:francis@odhisika.dev", label: "Email" }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target={social.label !== "Email" ? "_blank" : undefined}
                      rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                      className="group p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110"
                      aria-label={social.label}
                    >
                      <div className="text-gray-400 group-hover:text-white transition-colors">
                        {social.icon}
                      </div>
                    </a>
                  ))}
                </div>

                {/* Newsletter */}
                <div className="mt-6">
                  <p className="text-sm text-gray-400 mb-3">Get updates on new projects</p>
                  <div className="flex">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-r-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Portfolio. Crafted with passion and precision.
            </p>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Built with Next.js & Tailwind CSS</span>
              </span>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Menu - Moved to root for consistent backdrop blur */}
      <div className={`fixed inset-0 z-[100] md:hidden transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'
        }`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'
            }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Content */}
        <nav className={`absolute right-0 top-0 bottom-0 w-64 bg-gray-900 border-l border-white/10 p-8 flex flex-col space-y-6 transform transition-transform duration-500 ease-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
            >
              <X className="h-6 w-6 text-white" />
            </button>
          </div>

          {['Home', 'About', 'Projects', 'Services', 'Contact'].map((item, index) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
              className="text-xl font-medium text-gray-300 hover:text-white transition-colors duration-300 flex items-center space-x-3 group"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 scale-0 group-hover:scale-100 transition-transform duration-300" />
              <span>{item}</span>
            </a>
          ))}

          <div className="mt-auto pt-8 border-t border-white/10">
            <div className="flex space-x-4">
              <a href="https://github.com/Odhisika" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
              <a href="mailto:francis@odhisika.dev" aria-label="Email">
                <Mail className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </a>
            </div>
          </div>
        </nav>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-rotate-slow {
          animation: rotate-slow 8s linear infinite;
        }

        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </div>
  );
}