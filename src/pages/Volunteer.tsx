import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Heart, Users, Globe, CheckCircle2, Send } from 'lucide-react';

const opportunities = [
  {
    title: 'STEMACH Mentor',
    category: 'Education',
    description: 'Guide youth in our STEM + Culture programs, sharing your technical expertise and cultural wisdom.',
    commitment: '4-6 hours/week',
  },
  {
    title: 'Community Outreach',
    category: 'Advocacy',
    description: 'Help us connect with local leaders and families across the 15 counties of Liberia.',
    commitment: 'Flexible',
  },
  {
    title: 'Cultural Archivist',
    category: 'Heritage',
    description: 'Assist in documenting oral histories, traditional arts, and tribal traditions for our digital hub.',
    commitment: '8-10 hours/month',
  },
  {
    title: 'Event Coordinator',
    category: 'Events',
    description: 'Support the planning and execution of our annual Cultural Festival and leadership retreats.',
    commitment: 'Project-based',
  },
];

export default function Volunteer() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-terracotta text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Join the <span className="text-earth-dark">Movement</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              Your time and talent can help shape the next generation of Liberian leaders. Become a part of our village today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Volunteer */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-earth-dark mb-8">Why Volunteer with Us?</h2>
              <div className="space-y-6">
                {[
                  { title: 'Make a Tangible Impact', desc: 'Directly contribute to the growth and empowerment of Liberian youth.', icon: Heart },
                  { title: 'Preserve Heritage', desc: 'Help ensure that our rich cultural traditions are passed down to future generations.', icon: Globe },
                  { title: 'Build Your Network', desc: 'Connect with a community of passionate leaders, innovators, and change-makers.', icon: Users },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-terracotta/10 rounded-xl flex items-center justify-center text-terracotta shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-earth-dark mb-2">{item.title}</h3>
                      <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1000"
                  alt="Volunteers in action"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-ochre p-8 rounded-2xl shadow-xl max-w-xs">
                <p className="text-white font-serif italic text-lg">"Volunteering here changed my perspective on leadership and culture."</p>
                <p className="text-white/70 text-sm mt-4 font-bold uppercase tracking-widest">— Former Volunteer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Current Opportunities</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Find a role that matches your passion and skills.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opportunities.map((opp, i) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl border border-border hover:border-terracotta transition-colors group"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-muted rounded-full text-xs font-bold uppercase tracking-widest text-foreground/60">
                    {opp.category}
                  </span>
                  <span className="text-xs font-bold text-terracotta uppercase tracking-widest">
                    {opp.commitment}
                  </span>
                </div>
                <h3 className="text-2xl font-display font-bold text-earth-dark mb-4 group-hover:text-terracotta transition-colors">
                  {opp.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  {opp.description}
                </p>
                <Button variant="link" className="p-0 text-terracotta font-bold">
                  Apply for this role <CheckCircle2 className="ml-2" size={18} />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-24 bg-cream cultural-pattern">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-border">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-earth-dark mb-4">Volunteer Application</h2>
              <p className="text-foreground/60">Tell us a bit about yourself and how you'd like to help.</p>
            </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Full Name</label>
                  <Input placeholder="Enter your name" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Email Address</label>
                  <Input type="email" placeholder="Enter your email" className="rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Area of Interest</label>
                <select className="w-full bg-background border border-border rounded-xl px-4 py-2 focus:ring-2 focus:ring-terracotta outline-none">
                  <option>Select an area</option>
                  <option>STEMACH Education</option>
                  <option>Cultural Heritage</option>
                  <option>Community Outreach</option>
                  <option>Events & Logistics</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Why do you want to join us?</label>
                <Textarea placeholder="Share your motivation..." className="min-h-[120px] rounded-xl" />
              </div>
              <Button className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-full py-8 text-lg font-bold">
                Submit Application <Send className="ml-2" size={20} />
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
