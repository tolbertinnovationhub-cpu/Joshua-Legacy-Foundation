import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const events = [
  {
    title: 'Annual Cultural Festival 2026',
    date: 'June 15-17, 2026',
    time: '9:00 AM - 6:00 PM',
    location: 'Samuel Kanyon Doe Sports Complex, Monrovia',
    desc: 'A three-day celebration of Liberian heritage featuring traditional dance competitions, drumming workshops, and a showcase of indigenous crafts.',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'STEMACH Innovation Summit',
    date: 'August 10, 2026',
    time: '10:00 AM - 4:00 PM',
    location: 'Joshua Legacy Foundation Hub, Gbarnga',
    desc: 'Bringing together young innovators to present projects that solve local challenges using a blend of modern technology and traditional wisdom.',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Youth Leadership Retreat',
    date: 'October 5-8, 2026',
    time: 'All Day',
    location: 'Robertsport, Grand Cape Mount',
    desc: 'An intensive leadership development program for selected youth leaders from across the 15 counties, focused on ethical leadership and community service.',
    category: 'Leadership',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Events() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-liberia-blue text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Upcoming <span className="text-ochre">Events</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              Join us in our mission. From cultural festivals to innovation summits, our events are designed to inspire, educate, and empower.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {events.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-border flex flex-col lg:flex-row"
              >
                <div className="lg:w-1/3 h-64 lg:h-auto relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-terracotta text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    {event.category}
                  </div>
                </div>
                <div className="lg:w-2/3 p-8 lg:p-12 flex flex-col justify-center">
                  <h2 className="text-3xl font-display font-bold text-earth-dark mb-4">{event.title}</h2>
                  <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                    {event.desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="flex items-center space-x-3 text-foreground/60">
                      <Calendar size={20} className="text-terracotta" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-foreground/60">
                      <Clock size={20} className="text-terracotta" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-foreground/60 sm:col-span-2">
                      <MapPin size={20} className="text-terracotta" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-8">
                      Register Now
                    </Button>
                    <Button variant="outline" className="border-earth-dark text-earth-dark rounded-full px-8">
                      Learn More
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events CTA */}
      <section className="py-24 bg-earth-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold mb-6">Want to see what we've been up to?</h2>
          <p className="text-xl text-cream/70 mb-10 font-serif italic">
            Explore our archive of past events and the impact they've had on communities across Liberia.
          </p>
          <Link to="/news">
            <Button size="lg" className="bg-ochre hover:bg-ochre/90 text-white rounded-full px-10 py-7 text-lg">
              View Past Events <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
