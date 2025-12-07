import { motion } from 'framer-motion';
import { ArrowLeft, Github, Star, Download, ExternalLink, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

function Templates() {
  const templates = [
    {
      id: 1,
      name: 'HiCrew React Frontend',
      description: 'Modern React-based frontend with comprehensive features for virtual airline management. Includes pilot dashboard, flight tracking, SimBrief integration, tour system, and more.',
      image: '/templates/legacy.png',
      author: 'Diazro',
      authorUrl: 'https://github.com/alejandro-diazro',
      repoUrl: 'https://github.com/alejandro-diazro/HiCrewFrontend',
      status: 'stable',
      tags: ['React', 'SCSS', 'Responsive', 'Modern UI'],
      features: [
        'Pilot Dashboard & Profile',
        'Flight Booking System',
        'SimBrief Integration',
        'Multi-language Support',
        'Dark Mode Ready',
        'Tour System',
        'Real-time Flight Tracking',
        'Fleet Management',
        'Medal & Achievement System',
        'Responsive Design'
      ]
    },

  ];

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      <header className="sticky top-0 z-50 backdrop-blur-lg bg-slate-900/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Frontend Templates
            </h1>
            
            <div className="w-32"></div>
          </div>
        </div>
      </header>

      <section className="relative py-20 px-4 bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-0 left-1/4 animate-float"></div>
          <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-0 right-1/4 animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Frontend Templates
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Beautiful, responsive, and feature-rich frontend templates for your HiCrew virtual airline. 
              Choose a template, customize it, and launch your VA in minutes.
            </p>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-6 py-3">
              <span className="text-blue-300">{templates.length} template{templates.length !== 1 ? 's' : ''} available</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-8">
            {templates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="relative bg-gradient-to-br from-blue-500/20 to-purple-500/20 aspect-video md:aspect-auto">
                    <img src="/hicrew/templates/legacy.png" alt="HiCrew React Template"/>
                  </div>

                  <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-3xl font-bold">{template.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            template.status === 'stable' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                            template.status === 'beta' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                            'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          }`}>
                            {template.status}
                          </span>
                        </div>
                        <a
                          href={template.authorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors text-sm"
                        >
                          <Users className="w-4 h-4" />
                          <span>by {template.author}</span>
                        </a>
                      </div>
                    </div>

                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {template.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {template.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">Key Features</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {template.features.slice(0, 6).map((feature, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-gray-300">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      {template.features.length > 6 && (
                        <p className="text-xs text-gray-500 mt-2">+ {template.features.length - 6} more features</p>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={template.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30"
                      >
                        <Github className="w-5 h-5" />
                        View Repository
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/20 rounded-3xl p-12 text-center"
          >
            <h3 className="text-3xl font-bold mb-4">Want to Submit Your Template?</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Built a custom frontend for HiCrew? Share it with the community and help other virtual airlines get started!
            </p>
            <a
              href="https://github.com/alejandro-diazro/HiCrewBackend/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Submit Your Template
              <ExternalLink className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Templates;
