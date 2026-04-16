import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const quickLinks = [
  { name: 'STEMACH Education', path: '/programs' },
  { name: 'Cultural Heritage', path: '/culture' },
  { name: 'Leadership Training', path: '/programs' },
  { name: 'Donate Now', path: '/donate' },
  { name: 'Volunteer Opportunities', path: '/volunteer' },
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-10 md:pt-20 px-4 bg-earth-dark/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-border flex items-center space-x-4">
              <Search className="text-foreground/40" size={24} />
              <input
                autoFocus
                type="text"
                placeholder="Search for programs, news, or culture..."
                className="flex-grow bg-transparent border-none focus:ring-0 text-xl font-display"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              {query.length > 0 ? (
                <div className="space-y-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-foreground/40">Search Results</p>
                  <div className="text-center py-12">
                    <p className="text-foreground/60 italic">No results found for "{query}". Try searching for "STEMACH" or "Culture".</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-4">Quick Links</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {quickLinks.map((link) => (
                        <Link
                          key={link.name}
                          to={link.path}
                          onClick={onClose}
                          className="flex items-center justify-between p-4 bg-muted rounded-2xl hover:bg-terracotta hover:text-white transition-all group"
                        >
                          <span className="font-medium">{link.name}</span>
                          <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
