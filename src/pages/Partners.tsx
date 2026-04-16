import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Handshake, Globe, Target, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const partnerTypes = [
  {
    title: 'Corporate Partners',
    desc: 'Businesses looking to invest in Liberia\'s future through CSR initiatives and strategic alignment.',
    icon: Handshake,
    color: 'text-terracotta',
  },
  {
    title: 'NGOs & Foundations',
    desc: 'Collaborating with local and international organizations to scale our impact and share resources.',
    icon: Globe,
    color: 'text-liberia-blue',
  },
  {
    title: 'Government Agencies',
    desc: 'Working with the Ministry of Education and other bodies to align with national development goals.',
    icon: Target,
    color: 'text-ochre',
  },
  {
    title: 'Individual Benefactors',
    desc: 'Visionary individuals who want to leave a lasting legacy through significant personal investment.',
    icon: Users,
    color: 'text-liberia-red',
  },
];

export default function Partners() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-earth-dark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Our <span className="text-terracotta">Partners</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              We believe in the power of collaboration. Together with our partners, we are building a legacy of leadership and cultural pride for Liberia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-earth-dark mb-8">Why Partner with Us?</h2>
              <div className="space-y-6 text-lg text-foreground/70 leading-relaxed">
                <p>
                  The Joshua Legacy Foundation offers a unique opportunity to engage with Liberia's most promising youth through a culturally-rooted, innovation-focused framework.
                </p>
                <p>
                  By partnering with us, you gain access to a nationwide network of community leaders, a proven methodology for youth empowerment (STEMACH), and a chance to be part of a movement that is reclaiming Liberia's narrative.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <div className="text-3xl font-bold text-terracotta mb-1">15</div>
                  <div className="text-sm text-foreground/60 uppercase font-bold tracking-widest">Counties Reached</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-border">
                  <div className="text-3xl font-bold text-terracotta mb-1">100k+</div>
                  <div className="text-sm text-foreground/60 uppercase font-bold tracking-widest">Youth Impacted</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {partnerTypes.map((type, i) => (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-border hover:border-terracotta transition-colors group"
                >
                  <div className={`w-12 h-12 bg-muted rounded-xl flex items-center justify-center mb-6 ${type.color} group-hover:scale-110 transition-transform`}>
                    <type.icon size={24} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-earth-dark mb-4">{type.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{type.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-earth-dark mb-16">Trusted by Leading Organizations</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-60 grayscale hover:grayscale-0 transition-all">
            {['Global Missions', 'Ministry of Education', 'USAID', 'UNICEF', 'Save the Children', 'Plan International', 'Mercy Corps', 'ActionAid'].map((partner) => (
              <div key={partner} className="text-xl font-display font-bold text-earth-dark">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Form CTA */}
      <section className="py-24 bg-liberia-blue text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-10"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-display font-bold mb-8">Start a Conversation</h2>
          <p className="text-xl text-cream/70 mb-12 font-serif italic">
            Interested in exploring a partnership? Fill out our inquiry form and our team will be in touch to discuss how we can work together.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-7 text-lg">
              Partner with Us <ArrowRight className="ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
