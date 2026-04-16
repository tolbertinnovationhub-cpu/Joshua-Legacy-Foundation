import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, Lightbulb, Users, Cpu, ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    title: 'Spiritual Foundation',
    icon: Heart,
    color: 'bg-liberia-red',
    description: 'Rooting our youth in values and faith to build character and resilience.',
    details: [
      'Character development workshops',
      'Faith-based mentorship',
      'Ethical leadership seminars',
      'Spiritual growth retreats',
    ],
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'STEMACH Education',
    icon: Cpu,
    color: 'bg-terracotta',
    description: 'Science, Technology, Engineering, and Math + Culture and Heritage.',
    details: [
      'Ethno-mathematics in traditional weaving',
      'Sustainable engineering inspired by village architecture',
      'Digital storytelling and cultural archiving',
      'Agricultural science and traditional farming wisdom',
    ],
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800',
  },
  {
    title: 'Community Partnership',
    icon: Users,
    color: 'bg-liberia-blue',
    description: 'Working hand-in-hand with local leaders and families for lasting impact.',
    details: [
      'Local leadership collaboration',
      'Family empowerment initiatives',
      'Community-led development projects',
      'Sustainable partnership models',
    ],
    image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800',
  },
];

export default function Programs() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <section className="bg-earth-dark text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl drop-shadow-2xl"
          >
            <h1 className="text-4xl xs:text-5xl md:text-6xl font-display font-bold mb-6 drop-shadow-xl">
              Our <span className="text-terracotta">Programs</span>
            </h1>
            <p className="text-lg xs:text-xl text-cream/90 font-serif italic leading-relaxed drop-shadow-lg">
              We believe in a holistic approach to empowerment. Our programs are designed to equip Liberian youth with the tools of the future while keeping them grounded in the wisdom of the past.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {programs.map((program, i) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${i === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}
              >
                <div className="flex-1 w-full">
                  <div className="relative">
                    <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className={`absolute -bottom-6 -right-6 w-24 h-24 ${program.color} rounded-2xl flex items-center justify-center text-white shadow-xl`}>
                      <program.icon size={40} />
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-8">
                  <div className="space-y-4">
                    <h2 className="text-4xl font-display font-bold text-earth-dark">{program.title}</h2>
                    <p className="text-xl text-foreground/70 leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {program.details.map((detail) => (
                      <div key={detail} className="flex items-start space-x-3">
                        <div className={`mt-1.5 w-2 h-2 rounded-full ${program.color} shrink-0`}></div>
                        <span className="text-foreground/80">{detail}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Button className={`${program.color} hover:opacity-90 text-white rounded-full px-8 py-6 text-lg group`}>
                      Enroll or Partner <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-earth-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
            The <span className="text-ochre">STEMACH</span> Concept
          </h2>
          <p className="text-xl text-cream/70 font-serif italic mb-12 leading-relaxed">
            "STEMACH" is our signature methodology. It stands for Science, Technology, Engineering, and Math + Culture and Heritage. We believe that by teaching youth to see the science in our traditions and the engineering in our ancestors' solutions, we unlock a unique form of innovation that is authentically Liberian.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-2 text-ochre">Observe</h3>
              <p className="text-sm text-cream/60">Studying traditional techniques and their underlying principles.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-2 text-ochre">Integrate</h3>
              <p className="text-sm text-cream/60">Applying modern scientific methods to enhance traditional wisdom.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h3 className="text-xl font-bold mb-2 text-ochre">Innovate</h3>
              <p className="text-sm text-cream/60">Creating new solutions that are sustainable and culturally relevant.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mental Health & Cultural Healing */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full kente-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800"
                    alt="Cultural Healing"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -right-10 bg-liberia-blue p-10 rounded-3xl text-white shadow-2xl max-w-xs hidden md:block">
                  <p className="font-serif italic text-lg">
                    "Healing begins when we reconnect with our roots and our community."
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
                  Mental Health & <span className="text-terracotta">Cultural Healing</span>
                </h2>
                <p className="text-xl text-foreground/70 leading-relaxed">
                  In Liberia, healing has always been a communal act. We integrate modern mental health awareness with traditional cultural approaches to well-being.
                </p>
              </div>
              
              <div className="space-y-6">
                {[
                  { title: 'Palava Hut Circles', desc: 'Traditional conflict resolution and emotional processing in a safe, communal space.' },
                  { title: 'Ancestral Wisdom', desc: 'Using proverbs and stories to build resilience and provide perspective on life\'s challenges.' },
                  { title: 'Rhythmic Therapy', desc: 'Utilizing traditional drumming and dance as a form of somatic healing and stress release.' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center text-terracotta shrink-0">
                      <Heart size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-earth-dark mb-1">{item.title}</h3>
                      <p className="text-foreground/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-terracotta text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-6">Support Our Programs</h2>
          <p className="text-xl text-cream/80 mb-10">
            Your contribution helps us provide these life-changing programs to youth across Liberia.
          </p>
          <Button size="lg" className="bg-white text-terracotta hover:bg-cream rounded-full px-10 py-7 text-xl font-bold">
            Donate Now
          </Button>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-24 bg-earth-dark text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-10"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-display font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl text-cream/70 mb-10 font-serif italic">
            Whether you want to mentor, volunteer, or partner, there's a place for you in our mission.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/volunteer">
              <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-7 text-lg">
                Join Our Movement
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-earth-dark rounded-full px-10 py-7 text-lg">
                Become a Partner
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
