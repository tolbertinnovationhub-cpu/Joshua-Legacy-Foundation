import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Heart, Target, Eye, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-liberia-blue text-white py-32 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-30"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-ochre/20 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-[1px] w-8 bg-ochre"></div>
              <span className="text-sm font-bold uppercase tracking-widest text-ochre">Our Identity</span>
            </div>
            <h1 className="text-4xl xs:text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter">
              A Legacy of <br />
              <span className="text-ochre">Wisdom</span>
            </h1>
            <p className="text-lg xs:text-xl md:text-2xl text-cream/80 font-serif italic leading-relaxed border-l-2 border-ochre/30 pl-8">
              Founded on the belief that Liberia's greatest resource is its youth, and its greatest strength is its culture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cultural Narrative: The Joshua Legacy */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/4 h-full kente-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark">
                The <span className="text-terracotta">Joshua</span> Legacy
              </h2>
              <div className="space-y-6 text-lg text-foreground/70 leading-relaxed font-serif italic">
                <p>
                  In the tradition of the biblical Joshua, our foundation stands at the threshold of a new era for Liberia. Joshua was a leader who understood that to move forward into a new land, one must carry the sacred laws and wisdom of the ancestors.
                </p>
                <p>
                  We believe that the "New Land" for Liberian youth is a world of technology, global connectivity, and sustainable innovation. But we also believe that this world can only be truly conquered if we remain rooted in our 16 tribes, our traditional values, and our unique cultural identity.
                </p>
                <p className="text-earth-dark font-bold not-italic">
                  "We don't just build leaders; we build custodians of the Liberian soul."
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-cream">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000"
                  alt="The Joshua Legacy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-terracotta p-10 rounded-3xl text-white shadow-2xl hidden md:block">
                <p className="text-3xl font-display font-bold">16 Tribes</p>
                <p className="text-cream/70">One Legacy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute left-0 bottom-0 w-64 h-64 cultural-pattern opacity-5 -ml-32 -mb-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-cream p-12 rounded-[3rem] shadow-sm border border-border relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-terracotta/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-terracotta text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-terracotta/20">
                <Target size={32} />
              </div>
              <h2 className="text-4xl font-display font-bold text-earth-dark mb-6">Our Mission</h2>
              <p className="text-xl text-foreground/80 leading-relaxed font-serif italic">
                "To empower Liberian youth by integrating spiritual values, cultural heritage, and modern innovation to foster a generation of globally competitive leaders deeply rooted in their identity."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-liberia-blue p-12 rounded-[3rem] shadow-sm border border-liberia-blue/20 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <div className="w-14 h-14 bg-ochre text-earth-dark rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-ochre/20">
                <Eye size={32} />
              </div>
              <h2 className="text-4xl font-display font-bold mb-6">Our Vision</h2>
              <p className="text-xl text-cream/80 leading-relaxed font-serif italic">
                "A Liberia where every young person has the opportunity to lead and innovate while sustaining the rich cultural traditions of our ancestors."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-earth-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1000"
                  alt="Foundation History"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-ochre p-6 rounded-2xl shadow-xl">
                <span className="text-4xl font-display font-bold">Est. 2018</span>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-display font-bold mb-8">How We <span className="text-terracotta">Started</span></h2>
              <div className="space-y-6 text-cream/70 text-lg leading-relaxed">
                <p>
                  The Joshua Legacy Foundation was born out of a simple observation: many young Liberians felt disconnected from their heritage and lacked the mentorship needed to step into leadership roles.
                </p>
                <p>
                  Named after the biblical Joshua who led his people into a new land while honoring the laws of his ancestors, the foundation seeks to bridge the gap between tradition and modernity.
                </p>
                <p>
                  What started as a small community workshop in Monrovia has grown into a nationwide movement, impacting thousands of lives across all 15 counties of Liberia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute left-0 top-1/2 w-64 h-64 cultural-pattern opacity-5 -ml-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">Our <span className="text-terracotta">Journey</span></h2>
            <p className="text-xl text-foreground/60 font-serif italic max-w-2xl mx-auto">
              A timeline of growth, impact, and cultural reclamation.
            </p>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-terracotta/20 hidden md:block"></div>

            <div className="space-y-24">
              {[
                { year: '2018', title: 'The Vision', desc: 'Winston A. Tolbert identifies the need for a culturally-rooted leadership framework for Liberian youth.' },
                { year: '2020', title: 'Official Launch', desc: 'Joshua Legacy Foundation is officially registered and launches its first pilot program in Monrovia.' },
                { year: '2022', title: 'STEMACH Born', desc: 'The signature STEMACH methodology is developed, blending STEM education with Liberian heritage.' },
                { year: '2024', title: 'Nationwide Reach', desc: 'Foundation expands its programs to all 15 counties of Liberia, impacting thousands of youth.' },
                { year: '2026', title: 'Innovation Hubs', desc: 'Launch of state-of-the-art STEMACH Hubs, providing permanent centers for learning and innovation.' },
              ].map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 md:w-1/2"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-terracotta rounded-full border-4 border-cream z-20 flex items-center justify-center text-white font-bold text-sm hidden md:flex">
                    {item.year}
                  </div>
                  <div className={`flex-1 md:w-1/2 p-8 bg-white rounded-3xl shadow-sm border border-border ${i % 2 === 1 ? 'md:mr-16' : 'md:ml-16'}`}>
                    <div className="md:hidden text-terracotta font-bold mb-2">{item.year}</div>
                    <h3 className="text-2xl font-display font-bold text-earth-dark mb-4">{item.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-4">Our Leadership Team</h2>
            <p className="text-lg text-foreground/60 font-serif italic">The visionary leaders behind the foundation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { name: 'Winston A. Tolbert', role: 'Founder & Chairman' },
              { name: 'Samuel Asa Chenekan', role: 'Executive Director' },
              { name: 'John Okech Magero', role: 'Board Member' },
              { name: 'Sylvia Tolbert', role: 'Board Member' },
              { name: 'S. Benedict Powoe', role: 'Board Member' },
              { name: 'Cllr. Rufus MacDonald Garnett', role: 'Legal Counsel' },
            ].map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-border text-center group hover:border-terracotta transition-colors"
              >
                <div className="w-24 h-24 bg-muted rounded-full mx-auto mb-6 overflow-hidden">
                  <div className="w-full h-full bg-terracotta/10 flex items-center justify-center text-terracotta font-bold text-2xl">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-earth-dark mb-2">{member.name}</h3>
                <p className="text-terracotta font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-4">Board of Directors</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Providing strategic guidance and oversight.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Winston A. Tolbert', role: 'Chairman' },
              { name: 'Sylvia Tolbert', role: 'Member' },
              { name: 'John Okech Magero', role: 'Member' },
              { name: 'S. Benedict Powoe', role: 'Member' },
            ].map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-muted p-6 rounded-2xl text-center"
              >
                <h3 className="text-lg font-display font-bold text-earth-dark mb-1">{member.name}</h3>
                <p className="text-sm text-terracotta font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Everything you need to know about our work.</p>
          </div>

          <div className="space-y-6">
            {[
              { q: 'Where is the foundation located?', a: 'Our main office is in Monrovia, Liberia, but our programs reach youth across all 15 counties.' },
              { q: 'How can I volunteer?', a: 'We welcome volunteers! You can get in touch through our contact page or sign up for our newsletter for upcoming opportunities.' },
              { q: 'Is my donation tax-deductible?', a: 'Yes, we are a registered NGO and provide tax-deductible receipts for all contributions.' },
              { q: 'What does STEMACH stand for?', a: 'STEMACH stands for Science, Technology, Engineering, and Mathematics + Culture and Heritage.' },
            ].map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-muted border border-border"
              >
                <h3 className="text-xl font-bold text-earth-dark mb-3">{faq.q}</h3>
                <p className="text-foreground/70 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 cultural-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Our Core Values</h2>
            <p className="text-lg text-foreground/60 font-serif italic">The principles that guide every action we take.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Integrity', desc: 'Doing what is right, even when no one is watching, in the spirit of our ancestors.', icon: Heart },
              { title: 'Unity', desc: 'Celebrating our diversity across 16 tribes while working as one Liberia.', icon: Users },
              { title: 'Innovation', desc: 'Using our cultural wisdom to solve modern challenges through STEMACH.', icon: Target },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-border text-center"
              >
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6 text-terracotta">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-earth-dark mb-4">{value.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
