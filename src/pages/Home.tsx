import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Heart, Globe, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Youth Empowered', value: '5,000+' },
  { label: 'Communities Impacted', value: '25+' },
  { label: 'Cultural Workshops', value: '150+' },
  { label: 'Leadership Graduates', value: '1,200+' },
];

const testimonials = [
  {
    quote: "The Joshua Legacy Foundation didn't just give me skills; they gave me back my identity. I now lead my community with the wisdom of my ancestors.",
    author: "Kormassa Flomo",
    role: "Youth Leader, Lofa County",
  },
  {
    quote: "Combining STEM with our traditional weaving techniques opened my eyes to the innovation that has always existed in Liberia.",
    author: "Samuel Tweh",
    role: "STEMACH Student",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] md:h-[95vh] flex items-center overflow-hidden py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=2000"
            alt="Liberian Cultural Heritage"
            className="w-full h-full object-cover scale-105 animate-slow-zoom opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-earth-dark via-earth-dark/40 to-transparent"></div>
          <div className="absolute inset-0 cultural-pattern opacity-20 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-3xl drop-shadow-2xl"
          >
            <div className="flex items-center space-x-4 mb-6 md:mb-8">
              <div className="h-[2px] w-8 md:w-12 bg-terracotta"></div>
              <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-terracotta drop-shadow-md">
                Est. 2020 • Liberia
              </span>
            </div>
            
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-[1.1] md:leading-[0.9] mb-6 md:mb-8 tracking-tighter drop-shadow-xl">
              The Heart of <br />
              <span className="text-ochre">Liberian</span> Leadership
            </h1>
            
            <p className="text-lg xs:text-xl md:text-2xl text-cream/90 font-serif italic mb-10 md:text-12 leading-relaxed max-w-2xl border-l-4 border-terracotta pl-6 md:pl-8 py-2 drop-shadow-lg">
              Empowering youth through the sacred intersection of spiritual foundation, cultural heritage, and modern innovation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-8 md:px-10 py-6 md:py-8 text-lg md:text-xl shadow-2xl shadow-terracotta/20 group">
                Join the Movement 
                <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Link to="/culture">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white hover:text-earth-dark rounded-full px-8 md:px-10 py-6 md:py-8 text-lg md:text-xl backdrop-blur-sm">
                  Explore Heritage
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Motifs */}
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-ochre/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-20 w-96 h-96 bg-terracotta/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </section>

      {/* Core Approach Section */}
      <section className="py-24 bg-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
              Our <span className="text-terracotta">Core Approach</span>
            </h2>
            <p className="text-xl text-foreground/60 font-serif italic">
              A holistic methodology for sustainable transformation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { title: 'Spiritual Foundation', desc: 'Rooting our youth in values and faith to build character and resilience.', icon: Heart },
              { title: 'STEMACH Education', desc: 'Science, Technology, Engineering, and Math + Culture and Heritage.', icon: Globe },
              { title: 'Community Partnership', desc: 'Working hand-in-hand with local leaders and families for lasting impact.', icon: Users },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white p-10 rounded-3xl shadow-sm border border-border text-center group hover:border-terracotta transition-colors ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6 text-terracotta group-hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-earth-dark mb-4">{item.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="py-24 bg-earth-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                The <span className="text-terracotta">Challenge</span>
              </h2>
              <p className="text-lg text-cream/70 mb-6 leading-relaxed">
                Liberia faces a critical leadership gap. Many young people are disconnected from their cultural roots and lack access to the tools needed to thrive in a global economy.
              </p>
              <p className="text-lg text-cream/70 mb-8 leading-relaxed">
                We address this by reclaiming our heritage and building tomorrow's leaders today. Through STEMACH, we bridge the gap between tradition and technology.
              </p>
              <Button className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-8">
                Learn About STEMACH
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000"
                  alt="Liberian Youth"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culture Intro */}
      <section className="py-24 bg-earth-dark text-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Our Culture, Our <span className="text-ochre">Identity</span>
            </h2>
            <p className="text-xl text-cream/70 font-serif italic">
              Liberia is a tapestry of 16 tribes, each bringing a unique thread to our national story. We celebrate this diversity as our greatest strength.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { title: 'Traditional Dance', desc: 'The heartbeat of our people, expressing joy, sorrow, and triumph through rhythm.', icon: Heart },
              { title: 'Storytelling', desc: 'Passing down the wisdom of elders through the oral traditions of our ancestors.', icon: Globe },
              { title: 'Community Living', desc: 'The "Palava Hut" system of conflict resolution and collective decision making.', icon: Users },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <item.icon className="text-ochre mb-6 group-hover:scale-110 transition-transform" size={40} />
                <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-cream/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/culture">
              <Button className="bg-ochre hover:bg-ochre/90 text-white rounded-full px-8">
                Explore Liberian Traditions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-terracotta text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            {[
              { label: 'Youth Impacted', value: '100,000+' },
              { label: 'Counties Reached', value: '15' },
              { label: 'Partners & Supporters', value: '500+' },
            ].map((stat, i) => (
              <div key={stat.label}>
                <div className="text-4xl md:text-5xl font-display font-bold mb-2">{stat.value}</div>
                <div className="text-cream/80 text-sm uppercase tracking-widest font-bold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
                Our <span className="text-terracotta">Programs</span>
              </h2>
              <p className="text-xl text-foreground/60 font-serif italic">
                Holistic development that prepares youth for the challenges of tomorrow while keeping them connected to their roots.
              </p>
            </div>
            <Link to="/programs">
              <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white rounded-full px-8">
                View All Programs
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { title: 'Youth Leadership', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600' },
              { title: 'STEMACH Education', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600' },
              { title: 'Cultural Arts', img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600' },
              { title: 'Community Dev', img: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=600' },
            ].map((program, i) => (
              <motion.div
                key={program.title}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
                  <img
                    src={program.img}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-earth-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <Button size="sm" className="bg-white text-earth-dark hover:bg-cream rounded-full w-full">
                      Learn More
                    </Button>
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-earth-dark">{program.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Bento Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
              Our Vision for <span className="text-terracotta">Impact</span>
            </h2>
            <p className="text-xl text-foreground/60 font-serif italic">
              Building a legacy that spans generations and borders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl xl:max-w-7xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 bg-liberia-blue rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-white/20 transition-colors"></div>
              <div className="relative z-10 h-full flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">100,000+ Youth</h3>
                <p className="text-cream/70 text-base md:text-lg max-w-md">Our goal is to empower over 100,000 young Liberians with leadership skills and cultural pride by 2030.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-ochre rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden group"
            >
              <div className="relative z-10 h-full flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">15 Counties</h3>
                <p className="text-cream/70">Establishing a permanent presence in all 15 counties of Liberia.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-terracotta rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden group"
            >
              <div className="relative z-10 h-full flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">500+ Partners</h3>
                <p className="text-cream/70">Building a global network of supporters and community leaders.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 bg-earth-dark rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden group"
            >
              <div className="absolute inset-0 cultural-pattern opacity-20"></div>
              <div className="relative z-10 h-full flex flex-col justify-end">
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">STEMACH Hubs</h3>
                <p className="text-cream/70 text-base md:text-lg max-w-md">Creating state-of-the-art innovation centers that blend modern technology with ancestral wisdom.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest News Section */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
                Latest <span className="text-terracotta">Updates</span>
              </h2>
              <p className="text-xl text-foreground/60 font-serif italic">
                Stay informed about our recent activities and stories of change.
              </p>
            </div>
            <Link to="/news">
              <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white rounded-full px-8">
                View All News
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { title: 'STEMACH Hub Launch', date: 'March 15, 2026', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600' },
              { title: 'Annual Cultural Festival', date: 'Feb 20, 2026', img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600' },
              { title: 'New Global Partnership', date: 'Jan 10, 2026', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600' },
            ].map((news, i) => (
              <motion.div
                key={news.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group cursor-pointer ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6">
                  <img
                    src={news.img}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-terracotta uppercase tracking-widest">{news.date}</p>
                  <h3 className="text-xl font-display font-bold text-earth-dark group-hover:text-terracotta transition-colors">{news.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Voices of Impact (Testimonials) */}
      <section className="py-24 bg-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
              Voices of <span className="text-terracotta">Impact</span>
            </h2>
            <p className="text-xl text-foreground/60 font-serif italic">
              Real stories from the people we serve.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-white p-12 rounded-3xl shadow-sm border border-border"
              >
                <Quote className="absolute top-8 right-8 text-terracotta/10" size={80} />
                <p className="text-2xl font-serif italic text-earth-dark mb-8 leading-relaxed relative z-10">
                  "{t.quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-terracotta font-bold">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-earth-dark">{t.author}</div>
                    <div className="text-sm text-foreground/60">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How You Can Help Section */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 kente-pattern opacity-5 -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
              How You Can <span className="text-terracotta">Help</span>
            </h2>
            <p className="text-xl text-foreground/60 font-serif italic">
              There are many ways to support our mission and empower Liberian youth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { 
                title: 'Donate', 
                desc: 'Your financial contributions directly fund our scholarships, workshops, and community projects.',
                icon: Heart,
                link: '/donate',
                action: 'Give Now'
              },
              { 
                title: 'Volunteer', 
                desc: 'Share your skills and time to mentor youth, lead workshops, or support our administrative team.',
                icon: Users,
                link: '/volunteer',
                action: 'Join Us'
              },
              { 
                title: 'Partner', 
                desc: 'Collaborate with us as a corporate partner, NGO, or community organization to scale our impact.',
                icon: Globe,
                link: '/partners',
                action: 'Collaborate'
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-white p-10 rounded-[2rem] shadow-sm border border-border flex flex-col items-center text-center group hover:border-terracotta transition-colors ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-6 text-terracotta group-hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-earth-dark mb-4">{item.title}</h3>
                <p className="text-foreground/70 mb-8 leading-relaxed">{item.desc}</p>
                <Link to={item.link} className="mt-auto">
                  <Button variant="outline" className="border-terracotta text-terracotta hover:bg-terracotta hover:text-white rounded-full px-8">
                    {item.action}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Supporters */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-display font-bold text-earth-dark mb-12">Our Partners & Supporters</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {['Global Missions', 'Liberia Ministry of Education', 'USAID', 'UNICEF', 'Local Community Leaders'].map((partner) => (
              <div key={partner} className="text-xl font-display font-bold text-earth-dark whitespace-nowrap">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-liberia-blue text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-liberia-red rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-ochre rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
            Ready to Build the <span className="text-ochre">Legacy</span>?
          </h2>
          <p className="text-xl text-cream/80 mb-12 leading-relaxed">
            Whether you are a donor, a potential partner, or a young Liberian looking for growth, there is a place for you in our village.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-8 text-xl">
              Donate to the Cause
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-earth-dark rounded-full px-10 py-8 text-xl">
              Become a Partner
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
