import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, BookOpen, Download, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

function Documentation() {
  const [selectedDoc, setSelectedDoc] = useState('backend');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const docs = [
    {
      id: 'backend',
      title: 'Backend Documentation',
      description: 'Complete guide for HiCrew Backend API',
      icon: <FileText className="w-6 h-6" />,
      url: 'https://raw.githubusercontent.com/alejandro-diazro/HiCrewBackend/main/README.md',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'frontend',
      title: 'Frontend Documentation',
      description: 'React Frontend setup and customization',
      icon: <BookOpen className="w-6 h-6" />,
      url: 'https://raw.githubusercontent.com/alejandro-diazro/HiCrewFrontend/main/README.md',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  useEffect(() => {
    const fetchMarkdown = async () => {
      setLoading(true);
      const doc = docs.find(d => d.id === selectedDoc);
      
      try {
        const response = await fetch(doc.url);
        const text = await response.text();
        setContent(parseMarkdown(text));
      } catch (error) {
        setContent('<p class="text-red-400">Error loading documentation. Please check your internet connection.</p>');
      } finally {
        setLoading(false);
      }
    };

    fetchMarkdown();
  }, [selectedDoc]);

  const parseMarkdown = (markdown) => {
    let html = markdown;

    html = html.replace(/^### (.*$)/gim, '<h3 class="text-2xl font-bold mt-8 mb-4 text-blue-400">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-3xl font-bold mt-10 mb-4 text-blue-300">$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-4xl font-bold mt-12 mb-6 text-white">$1</h1>');

    html = html.replace(/\*\*(.*?)\*\*/gim, '<strong class="font-bold text-white">$1</strong>');

    html = html.replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>');

    html = html.replace(/\[([^\]]+)\]\(([^\)]+)\)/gim, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:text-blue-300 underline">$1</a>');

    html = html.replace(/```([^`]+)```/gim, '<pre class="bg-slate-800 border border-white/10 rounded-lg p-4 overflow-x-auto my-4"><code class="text-sm text-gray-300">$1</code></pre>');

    html = html.replace(/`([^`]+)`/gim, '<code class="bg-slate-800 border border-white/10 rounded px-2 py-1 text-sm text-blue-300">$1</code>');

    html = html.replace(/^\- (.*$)/gim, '<li class="ml-6 mb-2 text-gray-300">• $1</li>');
    html = html.replace(/^\* (.*$)/gim, '<li class="ml-6 mb-2 text-gray-300">• $1</li>');
    html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-6 mb-2 text-gray-300">$1</li>');

    html = html.replace(/\n\n/gim, '</p><p class="mb-4 text-gray-300 leading-relaxed">');
    
    return `<div class="prose prose-invert max-w-none"><p class="mb-4 text-gray-300 leading-relaxed">${html}</p></div>`;
  };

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
            
            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Documentation
            </h1>
            
            <div className="w-32"></div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">
                Documentation
              </h2>
              <div className="space-y-2">
                {docs.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedDoc === doc.id
                        ? 'bg-white/10 border-blue-500/50 shadow-lg shadow-blue-500/20'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-linear-to-br ${doc.color} mb-3`}>
                      {doc.icon}
                    </div>
                    <h3 className="font-semibold mb-1">{doc.title}</h3>
                    <p className="text-sm text-gray-400">{doc.description}</p>
                  </button>
                ))}
              </div>

              <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-xl">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-4">
                  Quick Links
                </h3>
                <div className="space-y-3">
                  <a
                    href="https://github.com/alejandro-diazro/HiCrewBackend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Backend Repository
                  </a>
                  <a
                    href="https://github.com/alejandro-diazro/HiCrewFrontend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Frontend Repository
                  </a>
                  <a
                    href="https://discord.gg/fRYtQJjYXx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                    Join Discord
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8"
            >
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                </div>
              ) : (
                <div 
                  className="markdown-content"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8 bg-linear-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-white/20 rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <Download className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Need Help?</h3>
                  <p className="text-gray-300 mb-4">
                    Join our Discord community for support, tutorials, and to connect with other virtual airline operators.
                  </p>
                  <a
                    href="https://discord.gg/fRYtQJjYXx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-lg font-semibold transition-all"
                  >
                    Join Discord Community
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Documentation;
