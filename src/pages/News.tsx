import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const newsItems = [
  {
    title: 'Joshua Legacy Foundation Launches STEMACH Hub in Monrovia',
    date: 'March 15, 2026',
    author: 'Samuel Asa Chenekan',
    category: 'Education',
    excerpt: 'We are thrilled to announce the opening of our newest STEMACH Hub, a space where technology meets tradition to inspire the next generation of Liberian innovators.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Celebrating the 16 Tribes: Our Annual Cultural Festival',
    date: 'February 20, 2026',
    author: 'Winston A. Tolbert',
    category: 'Culture',
    excerpt: 'Join us as we reflect on the success of our recent Cultural Festival, which brought together youth from all 15 counties to celebrate our diverse heritage.',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'New Partnership with Global Education Initiative',
    date: 'January 10, 2026',
    author: 'John Okech Magero',
    category: 'Partnerships',
    excerpt: 'We have officially partnered with the Global Education Initiative to expand our scholarship programs and provide more opportunities for Liberian students.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
  },
];

export default function News() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-deep-green text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Latest <span className="text-ochre">News</span> & Updates
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              Stay informed about our latest projects, events, and stories of impact from across Liberia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {newsItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 shadow-sm">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-terracotta text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                    {item.category}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 text-xs text-foreground/50 uppercase tracking-widest font-bold">
                    <span className="flex items-center"><Calendar size={14} className="mr-1" /> {item.date}</span>
                    <span className="flex items-center"><User size={14} className="mr-1" /> {item.author}</span>
                  </div>
                  <h2 className="text-2xl font-display font-bold text-earth-dark group-hover:text-terracotta transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-foreground/70 leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                  <Button variant="link" className="text-terracotta p-0 font-bold group">
                    Read Full Story <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-earth-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-10"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-md p-10 md:p-16 rounded-[3rem] border border-white/10"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Join Our <span className="text-ochre">Village</span></h2>
            <p className="text-xl text-cream/70 mb-10 font-serif italic">
              Subscribe to our newsletter for cultural insights, program updates, and stories of impact.
            </p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-grow bg-white/10 border border-white/20 rounded-full px-8 py-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-terracotta transition-all"
              />
              <Button type="submit" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-4 text-lg font-bold shadow-xl shadow-terracotta/20">
                Subscribe
              </Button>
            </form>
            <p className="mt-6 text-xs text-cream/40 uppercase tracking-widest font-bold">
              Respecting your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
