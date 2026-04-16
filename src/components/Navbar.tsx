import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SearchModal from './SearchModal';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Programs', path: '/programs' },
  { name: 'Culture', path: '/culture' },
  { name: 'Impact', path: '/impact' },
  { name: 'Events', path: '/events' },
  { name: 'Partners', path: '/partners' },
  { name: 'Resources', path: '/resources' },
  { name: 'News', path: '/news' },
  { name: 'Volunteer', path: '/volunteer' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-liberia-red rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl">
              J
            </div>
            <span className="font-display font-bold text-lg md:text-xl tracking-tight text-earth-dark">
              Joshua Legacy <span className="text-terracotta">Foundation</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-foreground/70 hover:text-terracotta transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 text-foreground/60 hover:text-terracotta transition-colors"
            >
              <Search size={20} />
            </button>
            <Link to="/donate">
              <Button className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-6">
                Donate Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="text-foreground p-2"
            >
              <Search size={24} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-foreground hover:bg-muted rounded-md"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link to="/donate" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-full py-6 text-lg">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
