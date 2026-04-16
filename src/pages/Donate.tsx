import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, ShieldCheck, Globe, Users, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const donationTiers = [
  {
    amount: '$25',
    label: 'Friend of the Foundation',
    impact: 'Provides educational materials for one student in our STEMACH program.',
    color: 'border-ochre/20 hover:border-ochre',
  },
  {
    amount: '$50',
    label: 'Cultural Guardian',
    impact: 'Funds a traditional dance or drumming workshop for a community youth group.',
    color: 'border-terracotta/20 hover:border-terracotta',
  },
  {
    amount: '$100',
    label: 'Legacy Builder',
    impact: 'Sponsors a leadership training retreat for five promising young Liberians.',
    color: 'border-liberia-blue/20 hover:border-liberia-blue',
  },
  {
    amount: '$500',
    label: 'Village Visionary',
    impact: 'Supports a community-led development project, such as a clean water initiative.',
    color: 'border-deep-green/20 hover:border-deep-green',
  },
];

export default function Donate() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-liberia-red text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Invest in <span className="text-earth-dark">Liberia's Future</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              Your donation is more than a gift; it is an investment in the leadership, culture, and sustainable development of our nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Choose Your Impact</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Every contribution, no matter the size, makes a difference.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {donationTiers.map((tier) => (
              <motion.div
                key={tier.amount}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedTier(tier.amount)}
                className={`cursor-pointer bg-white p-8 rounded-3xl border-2 transition-all ${selectedTier === tier.amount ? 'border-terracotta shadow-lg' : tier.color} flex flex-col h-full`}
              >
                <div className="text-4xl font-display font-bold text-earth-dark mb-2">{tier.amount}</div>
                <div className="text-sm font-bold uppercase tracking-widest text-terracotta mb-6">{tier.label}</div>
                <p className="text-foreground/70 text-sm leading-relaxed flex-grow">
                  {tier.impact}
                </p>
                <Button className={`mt-8 rounded-full w-full ${selectedTier === tier.amount ? 'bg-terracotta' : 'bg-muted text-foreground hover:bg-muted/80'}`}>
                  Select
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Custom Amount */}
          <div className="max-w-2xl mx-auto bg-white p-10 rounded-3xl shadow-sm border border-border text-center">
            <h3 className="text-2xl font-display font-bold text-earth-dark mb-6">Or Enter a Custom Amount</h3>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-foreground/40">$</span>
                <input
                  type="number"
                  placeholder="0.00"
                  className="w-full bg-muted border-none rounded-full pl-12 pr-6 py-4 text-2xl font-bold focus:ring-2 focus:ring-terracotta"
                />
              </div>
              <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-4 text-xl font-bold">
                Donate Now
              </Button>
            </div>
            <div className="flex items-center justify-center space-x-6 text-xs text-foreground/40 uppercase tracking-widest font-bold">
              <span className="flex items-center"><ShieldCheck size={14} className="mr-1" /> Secure Payment</span>
              <span className="flex items-center"><Globe size={14} className="mr-1" /> Tax Deductible</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section className="py-24 bg-earth-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold mb-8">Our Commitment to <span className="text-ochre">Transparency</span></h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-ochre shrink-0">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">90% Direct Impact</h3>
                    <p className="text-cream/70 leading-relaxed">90 cents of every dollar donated goes directly to our programs and the communities we serve.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-ochre shrink-0">
                    <Users size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Local Accountability</h3>
                    <p className="text-cream/70 leading-relaxed">We work with local community leaders to ensure that every project is needed and sustainable.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 p-10 rounded-3xl border border-white/10">
              <h3 className="text-2xl font-display font-bold mb-6">Where Your Money Goes</h3>
              <div className="space-y-6">
                {[
                  { label: 'Programs & Education', percent: '75%' },
                  { label: 'Community Infrastructure', percent: '15%' },
                  { label: 'Operations & Admin', percent: '10%' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm font-bold uppercase tracking-widest mb-2">
                      <span>{item.label}</span>
                      <span className="text-ochre">{item.percent}</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-ochre" style={{ width: item.percent }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
