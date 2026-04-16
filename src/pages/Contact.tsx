import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero */}
      <section className="bg-ochre text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Get in <span className="text-earth-dark">Touch</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              We would love to hear from you. Whether you want to partner, volunteer, or just learn more about our work, our doors are always open.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-display font-bold text-earth-dark mb-8">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-terracotta/10 rounded-xl flex items-center justify-center text-terracotta shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-earth-dark">Our Office</h3>
                      <p className="text-foreground/70">123 Tubman Boulevard, Monrovia, Liberia</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-liberia-blue/10 rounded-xl flex items-center justify-center text-liberia-blue shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-earth-dark">Phone Number</h3>
                      <p className="text-foreground/70">+231 00 000 000 / +231 00 000 001</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-ochre/10 rounded-xl flex items-center justify-center text-ochre shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-earth-dark">Email Address</h3>
                      <p className="text-foreground/70">info@joshualegacy.org / partnerships@joshualegacy.org</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-earth-dark text-white p-10 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-terracotta rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
                <h3 className="text-2xl font-display font-bold mb-4 relative z-10">Visit Our Palava Hut</h3>
                <p className="text-cream/70 mb-6 relative z-10">
                  Our community center is open Monday to Friday, 9:00 AM to 5:00 PM. Come experience our cultural exhibits and learn about our programs in person.
                </p>
                <Button className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full relative z-10">
                  Schedule a Visit
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-border">
              <h2 className="text-3xl font-display font-bold text-earth-dark mb-8">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Full Name</label>
                    <Input placeholder="Enter your name" className="rounded-xl border-border focus:ring-terracotta" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Email Address</label>
                    <Input type="email" placeholder="Enter your email" className="rounded-xl border-border focus:ring-terracotta" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Subject</label>
                  <Input placeholder="What is this regarding?" className="rounded-xl border-border focus:ring-terracotta" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Message</label>
                  <Textarea placeholder="How can we help you?" className="min-h-[150px] rounded-xl border-border focus:ring-terracotta" />
                </div>
                <Button className="w-full bg-terracotta hover:bg-terracotta/90 text-white rounded-full py-8 text-lg font-bold">
                  Send Message <Send className="ml-2" size={20} />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-muted relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-terracotta mx-auto mb-4" />
            <p className="text-foreground/60 font-bold uppercase tracking-widest">Interactive Map Coming Soon</p>
            <p className="text-sm text-foreground/40">Monrovia, Liberia</p>
          </div>
        </div>
        <div className="absolute inset-0 cultural-pattern opacity-10"></div>
      </section>
    </div>
  );
}
