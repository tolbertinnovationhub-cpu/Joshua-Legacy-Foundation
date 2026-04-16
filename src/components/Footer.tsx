import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-earth-dark text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-liberia-red rounded-full flex items-center justify-center text-white font-bold text-lg">
                J
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                Joshua Legacy Foundation
              </span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering the youth of Liberia through leadership, education, and the preservation of our rich cultural heritage.
            </p>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="hover:text-terracotta transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-terracotta transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-terracotta transition-colors"><Instagram size={20} /></a>
            </div>
            <div className="max-w-xs">
              <h4 className="font-display font-bold text-sm mb-4 uppercase tracking-widest text-ochre">Join Our Village</h4>
              <p className="text-xs text-cream/50 mb-4">Stay updated on our latest cultural initiatives and impact stories.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-xs text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-terracotta flex-grow"
                />
                <button type="submit" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-6 py-2 text-xs font-bold transition-all shadow-lg shadow-terracotta/10">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li><Link to="/about" className="hover:text-terracotta transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="hover:text-terracotta transition-colors">Our Programs</Link></li>
              <li><Link to="/culture" className="hover:text-terracotta transition-colors">Cultural Heritage</Link></li>
              <li><Link to="/impact" className="hover:text-terracotta transition-colors">Our Impact</Link></li>
              <li><Link to="/events" className="hover:text-terracotta transition-colors">Events</Link></li>
              <li><Link to="/partners" className="hover:text-terracotta transition-colors">Partners</Link></li>
              <li><Link to="/resources" className="hover:text-terracotta transition-colors">Resources</Link></li>
              <li><Link to="/volunteer" className="hover:text-terracotta transition-colors">Volunteer</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Programs</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li><Link to="/programs" className="hover:text-terracotta transition-colors">Spiritual Foundation</Link></li>
              <li><Link to="/programs" className="hover:text-terracotta transition-colors">STEMACH Education</Link></li>
              <li><Link to="/programs" className="hover:text-terracotta transition-colors">Community Partnership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-terracotta shrink-0" />
                <span>Monrovia, Liberia</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-terracotta shrink-0" />
                <span>+231 00 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-terracotta shrink-0" />
                <span>info@joshualegacy.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Joshua Legacy Foundation. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
