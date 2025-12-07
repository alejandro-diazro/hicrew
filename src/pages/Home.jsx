import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Plane, Github, ExternalLink, Users, Sparkles, Code2, Layout, Radio, BookOpen, FileText, Video } from 'lucide-react';

function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-blue-500/30 rounded-full blur-3xl -top-20 -left-20 animate-float"></div>
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -bottom-20 -right-20 animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Open Source Virtual Airline Management</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
              HiCrew
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              A complete, modular, and open-source ecosystem for managing virtual airlines. 
              Build your own experience with our flexible backend and customizable frontends.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://github.com/alejandro-diazro/HiCrewBackend"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/50"
              >
                <Github className="w-5 h-5" />
                View Backend
              </a>
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105"
              >
                <Layout className="w-5 h-5" />
                Browse Templates
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What is HiCrew?</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A comprehensive open-source platform designed to power virtual airlines with modern technology and flexible architecture. No need to use ACARS
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code2 className="w-12 h-12" />,
                title: 'Backend API',
                description: 'RESTful API built with Node.js, Express, and Prisma ORM. Includes JWT authentication, SimBrief integration, IVAO/VATSIM support, and complete pilot management.',
                link: 'https://github.com/alejandro-diazro/HiCrewBackend',
                status: 'Available',
                statusColor: 'bg-green-500'
              },
              {
                icon: <Layout className="w-12 h-12" />,
                title: 'Frontend Templates',
                description: 'Modern React-based web interface with responsive design, real-time flight tracking, tour system, and comprehensive pilot dashboard.',
                link: '/hicrew/templates',
                status: '1 Available',
                statusColor: 'bg-blue-500',
                internal: true
              },
              {
                icon: <Radio className="w-12 h-12" />,
                title: 'HiACARS',
                description: 'Advanced flight tracking software for real-time ACARS reporting, compatible with multiple simulators. Currently in active development.',
                link: '#',
                status: 'In Development',
                statusColor: 'bg-yellow-500'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="h-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:border-blue-500/50">
                  <div className="text-blue-400 mb-4">
                    {item.icon}
                  </div>
                  
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                    <span className={`${item.statusColor} text-xs text-white px-2 py-1 rounded-lg`}>
                      {item.status}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 mb-6">
                    {item.description}
                  </p>
                  
                  {item.link !== '#' && (
                    <a
                      href={item.link}
                      target={item.internal ? '' : '_blank'}
                      rel={item.internal ? '' : 'noopener noreferrer'}
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      View {item.internal ? 'Templates' : 'Repository'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-400">Everything you need to run a professional virtual airline</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'SimBrief Integration', desc: 'Full integration with SimBrief for flight planning' },
              { title: 'IVAO/VATSIM Support', desc: 'Direct prefile to network systems' },
              { title: 'Tour System', desc: 'Multi-leg tours with progression tracking' },
              { title: 'Fleet Management', desc: 'Complete aircraft and livery management' },
              { title: 'Rank System', desc: 'Pilot progression and career advancement' },
              { title: 'Multi-mode Flights', desc: 'Charter, regular, and free flight modes' },
              { title: 'Medal System', desc: 'Achievements and rewards for pilots' },
              { title: 'Route Management', desc: 'Customizable airline route network' },
              { title: 'Real-time Tracking', desc: 'Live flight monitoring with ACARS or without it' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-xl p-6 hover:border-blue-500/50 transition-all"
              >
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Virtual Airlines Using HiCrew</h2>
            <p className="text-xl text-gray-400">Join the growing community of virtual airlines</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              { name: 'Thor Airlines', code: 'THR', description: 'The airline that started this project', web: 'https://thorairlinesva.es/' },
              { name: 'Executive Airlines', code: 'EXU', description: 'A historic airline that took the step of changing its system to make things easier for its pilots.', web: 'https://executive-airlinesva.es/' },
              { name: 'FlyWind VA', code: 'FWN', description: 'Mexican airline, which entrusted its creation to us', web: 'https://flywindva.com/' }
            ].map((va, index) => (
                <motion.div
                    key={index}
                    initial={{opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true}}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all"
                >
                  <div
                      className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {va.code}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{va.name}</h3>
                  <p className="text-gray-400 text-sm">{va.description}</p>
                  <a
                      href={va.web}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Website
                    <ExternalLink className="w-4 h-4"/>
                  </a>
                </motion.div>
            ))}
          </div>

          <motion.div
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              viewport={{once: true}}
              className="text-center"
          >
            <p className="text-gray-400 mb-4">Using HiCrew for your virtual airline?</p>
            <a
                href="https://discord.gg/fRYtQJjYXx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
            >
              Let us know to be featured here.
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/20 rounded-3xl p-12 text-center"
          >
            <Users className="w-16 h-16 mx-auto mb-6 text-blue-400" />
            <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Connect with other virtual airline operators, get support, share ideas, and stay updated with the latest developments
            </p>
            <a
              href="https://discord.gg/fRYtQJjYXx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#5865F2] hover:bg-[#4752C4] text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Join Discord Server
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                Tutorials & Manuals
              </span>
            </h2>
            <p className="text-xl text-gray-400">Learn how to use and customize HiCrew</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/docs">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-blue-400/50 transition-all duration-300 hover:scale-105"
              >
              <div className="bg-blue-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500/30 transition-colors">
                <BookOpen className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Getting Started Guide</h3>
              <p className="text-gray-400 mb-4">
                Complete guide to install, configure and deploy HiCrew Backend and Frontend systems
              </p>
              <div className="flex items-center gap-2 text-blue-400 group-hover:gap-3 transition-all">
                <span>Read Documentation</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </motion.div>
            </Link>

            <motion.a
              href="hicrew/docs"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-purple-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/30 transition-colors">
                <FileText className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">API Reference</h3>
              <p className="text-gray-400 mb-4">
                Comprehensive API documentation with endpoints, parameters, and integration examples
              </p>
              <div className="flex items-center gap-2 text-purple-400 group-hover:gap-3 transition-all">
                <span>View API Docs</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>

            <motion.a
              href="https://discord.gg/fRYtQJjYXx"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group bg-gradient-to-br from-cyan-500/10 to-green-500/10 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105"
            >
              <div className="bg-cyan-500/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500/30 transition-colors">
                <Video className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Video Tutorials</h3>
              <p className="text-gray-400 mb-4">
                Step-by-step video guides and support from our community on Discord
              </p>
              <div className="flex items-center gap-2 text-cyan-400 group-hover:gap-3 transition-all">
                <span>Join Community</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get Started</h2>
            <p className="text-xl text-gray-400">Choose your path and start building</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4">Use the Complete System</h3>
              <p className="text-gray-400 mb-6">
                Deploy both the backend and frontend for a full-featured virtual airline management system
              </p>
              <ol className="space-y-3 text-gray-300 mb-6">
                <li className="flex items-start gap-3">
                  <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
                  <span>Clone and setup the Backend API</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
                  <span>Clone and configure the Frontend</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
                  <span>Customize for your virtual airline</span>
                </li>
              </ol>
              <Link
                to="/docs"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                Read Full Documentation
                <ExternalLink className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4">Build Your Own Frontend</h3>
              <p className="text-gray-400 mb-6">
                Use our backend API and create a custom interface that fits your unique needs
              </p>
              <ol className="space-y-3 text-gray-300 mb-6">
                <li className="flex items-start gap-3">
                  <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">1</span>
                  <span>Setup the Backend API</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">2</span>
                  <span>Design your custom interface</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">3</span>
                  <span>Connect to the API endpoints</span>
                </li>
              </ol>
              <a
                href="hicrew/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
              >
                View API Documentation
                <ExternalLink className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Plane className="w-6 h-6 text-blue-400" />
              <span className="text-xl font-bold">HiCrew</span>
            </div>
            
            <div className="flex gap-6">
              <a
                href="https://github.com/srteam-dev/HiCrewBackend"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://discord.gg/fRYtQJjYXx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </a>
            </div>
            
            <p className="text-gray-400 text-sm">
              © {(new Date().getFullYear())} HiCrew. Open source under MIT License
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
