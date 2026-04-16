import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Users, BookOpen, Globe, ArrowRight, Target } from 'lucide-react';
import ReachMap from '../components/ReachMap';
import { Link } from 'react-router-dom';

const stories = [
  {
    name: 'From Street to Scholar',
    location: 'Monrovia',
    before: 'Struggling with the harsh realities of street life, lacking access to education and a stable support system.',
    after: 'Through our scholarship and mentorship programs, this young leader has transitioned from the streets to the classroom, now excelling in their studies and serving as an inspiration to others.',
    quote: "Education was a distant dream, but Joshua Legacy Foundation made it my reality. I am now building a future I never thought possible.",
    image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: 'Reclaiming Heritage',
    location: 'Nimba County',
    before: 'Feeling disconnected from their cultural identity and ancestral wisdom in a rapidly modernizing world.',
    after: 'By participating in our cultural preservation workshops, they have reclaimed their heritage, learning traditional arts and the "Palava Hut" system of leadership.',
    quote: "I found my strength in my roots. Our culture is not just the past; it is the compass for our future.",
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800',
  },
  {
    name: "Building Tomorrow's Leaders",
    location: 'Grand Bassa',
    before: 'Lacking the confidence and skills to take on leadership roles within their community.',
    after: 'Our leadership training has equipped them with the tools to advocate for change, leading community development projects and mentoring younger youth.',
    quote: "Leadership is about service. I am proud to serve my community and lead the way for the next generation.",
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Impact() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-terracotta text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=2000"
            alt="Liberian Impact"
            className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-terracotta via-terracotta/60 to-transparent"></div>
          <div className="absolute inset-0 cultural-pattern opacity-30 mix-blend-overlay"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl drop-shadow-2xl"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-8 bg-white"></div>
              <span className="text-sm font-bold uppercase tracking-widest text-white/80 drop-shadow-md">Our Success</span>
            </div>
            <h1 className="text-4xl xs:text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter drop-shadow-xl">
              Real <span className="text-earth-dark">Change</span>, <br />
              Real Stories
            </h1>
            <p className="text-lg xs:text-xl md:text-2xl text-cream/90 font-serif italic leading-relaxed border-l-2 border-white/30 pl-8 drop-shadow-lg">
              Real stories of transformation, rooted in identity and fueled by leadership. We measure our success not just in numbers, but in the lives changed and the legacies built.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { label: 'Youth Impacted', value: '100,000+', icon: Users, color: 'text-terracotta' },
              { label: 'Counties Reached', value: '15', icon: Globe, color: 'text-liberia-blue' },
              { label: 'Partners & Supporters', value: '500+', icon: Target, color: 'text-ochre' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white p-8 rounded-3xl shadow-sm border border-border text-center ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6 ${stat.color}`}>
                  <stat.icon size={32} />
                </div>
                <div className="text-4xl font-display font-bold text-earth-dark mb-2">{stat.value}</div>
                <div className="text-sm text-foreground/60 uppercase tracking-widest font-bold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reach Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-earth-dark mb-8">Our <span className="text-terracotta">Presence</span> Across Liberia</h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-8">
                We are committed to reaching every corner of our nation. From the urban centers of Montserrado to the remote forests of Lofa, our programs are designed to be accessible to all Liberian youth.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                  <p className="font-bold text-earth-dark">Active Programs in 15 Counties</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                  <p className="font-bold text-earth-dark">500+ Local Community Partners</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                  <p className="font-bold text-earth-dark">Nationwide Leadership Network</p>
                </div>
              </div>
            </div>
            <ReachMap />
          </div>
        </div>
      </section>

      {/* Stories Section */}
      <section className="py-24 bg-earth-dark text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Transformation Stories</h2>
            <p className="text-xl text-cream/60 font-serif italic max-w-2xl mx-auto">
              Behind every statistic is a human being who has rediscovered their power and purpose.
            </p>
          </div>

          <div className="space-y-32">
            {stories.map((story, i) => (
              <motion.div
                key={story.name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}
              >
                <div className="flex-1 w-full">
                  <div className="relative">
                    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
                      <img
                        src={story.image}
                        alt={story.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="absolute -bottom-8 -left-8 bg-terracotta p-8 rounded-2xl shadow-xl max-w-xs hidden md:block">
                      <p className="font-serif italic text-white text-lg">
                        "{story.quote}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <h3 className="text-4xl font-display font-bold text-ochre">{story.name}</h3>
                      <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-cream/70">{story.location}</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-sm uppercase tracking-widest font-bold text-cream/40 mb-2">The Struggle</h4>
                        <p className="text-lg text-cream/80 leading-relaxed">{story.before}</p>
                      </div>
                      <div className="w-12 h-1 bg-terracotta/30"></div>
                      <div>
                        <h4 className="text-sm uppercase tracking-widest font-bold text-ochre mb-2">The Transformation</h4>
                        <p className="text-lg text-cream/80 leading-relaxed">{story.after}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-cream cultural-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-display font-bold text-earth-dark mb-8">Help Us Write More Stories</h2>
          <p className="text-xl text-foreground/70 mb-12 leading-relaxed">
            Your support directly funds the programs that make these transformations possible. Join us in building a legacy for Liberia.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/donate">
              <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white px-10 py-8 rounded-full font-bold text-xl transition-all transform hover:scale-105">
                Donate to the Foundation
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button size="lg" variant="outline" className="border-earth-dark text-earth-dark hover:bg-earth-dark hover:text-white px-10 py-8 rounded-full font-bold text-xl transition-all transform hover:scale-105">
                Volunteer Your Time
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
