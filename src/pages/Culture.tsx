import { motion } from 'motion/react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Quote } from 'lucide-react';

const tribes = [
  { name: 'Kpelle', desc: 'The largest ethnic group in Liberia, primarily located in central Liberia. Known for their rich agricultural traditions and deep connection to the land.' },
  { name: 'Bassa', desc: 'Concentrated in Grand Bassa, Rivercess, and Montserrado. Famous for their unique Bassa Vah script and strong maritime heritage.' },
  { name: 'Gio', desc: 'Hailing from Nimba County, the Gio people are known for their vibrant traditional dances and intricate mask-making traditions.' },
  { name: 'Kru', desc: 'Renowned as skilled seafarers and fishermen along the coast. They have a history of fierce independence and cultural pride.' },
  { name: 'Mandingo', desc: 'A major ethnic group across West Africa, in Liberia they are known for their strong trading networks and Islamic scholarly traditions.' },
];

const traditions = [
  {
    title: 'Traditional Dance & Drumming',
    desc: 'Dance is the heartbeat of Liberian life. From the rhythmic movements of the Gio to the powerful drumming of the Bassa, every step and beat tells a story of our history and resilience.',
  },
  {
    title: 'Storytelling & Oral History',
    desc: 'In the absence of written records for many generations, our history was carried in the voices of our elders. We promote the art of storytelling to keep our ancestral wisdom alive.',
  },
  {
    title: 'Respect for Elders',
    desc: 'In Liberian culture, elders are the custodians of wisdom. We teach our youth that honoring those who came before us is the foundation of a stable and prosperous society.',
  },
  {
    title: 'Community Living',
    desc: 'The concept of "Ubuntu" or "I am because we are" is central to our way of life. We promote collective responsibility and the "Palava Hut" system of peaceful resolution.',
  },
];

const proverbs = [
  {
    text: "When the roots are deep, there is no reason to fear the wind.",
    meaning: "A person who is strongly connected to their culture and identity can withstand any challenge life throws at them.",
  },
  {
    text: "It takes a village to raise a child.",
    meaning: "The upbringing of a child is a collective responsibility of the entire community, not just the parents.",
  },
  {
    text: "The palm tree does not grow without the sun, nor the leader without the people.",
    meaning: "Leadership is a relationship of mutual dependence; a leader is nothing without the support and well-being of their community.",
  },
  {
    text: "If you want to go fast, go alone. If you want to go far, go together.",
    meaning: "Collective action and unity are essential for long-term progress and sustainable development.",
  },
  {
    text: "The river that forgets its source will soon dry up.",
    meaning: "A people who forget their history and culture will lose their vitality and direction.",
  },
];

const galleryItems = [
  { title: 'Traditional Dance', category: 'Tradition', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-2 md:row-span-2' },
  { title: 'Village Architecture', category: 'Heritage', image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
  { title: 'Traditional Weaving', category: 'Craft', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
  { title: 'Drumming Ceremony', category: 'Event', image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-1 md:row-span-2' },
  { title: 'Youth Leadership', category: 'Foundation', image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
  { title: 'Community Gathering', category: 'Culture', image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800', span: 'md:col-span-1 md:row-span-1' },
];

export default function Culture() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Hero Section */}
      <section className="relative py-48 bg-earth-dark text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=2000"
            alt="Liberian Culture"
            className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-earth-dark/80 via-transparent to-earth-dark"></div>
          <div className="absolute inset-0 cultural-pattern opacity-30 mix-blend-overlay"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="drop-shadow-2xl"
          >
            <div className="inline-block px-4 py-1 bg-terracotta text-white text-xs font-bold uppercase tracking-[0.4em] rounded-full mb-8 shadow-lg">
              Sacred Heritage
            </div>
            <h1 className="text-3xl xs:text-4xl md:text-8xl font-display font-bold mb-8 tracking-tighter drop-shadow-xl">
              Our <span className="text-ochre">Roots</span>, <br />
              Our Future
            </h1>
            <p className="text-lg xs:text-xl md:text-3xl text-cream/70 font-serif italic max-w-3xl mx-auto leading-relaxed border-y border-white/10 py-6 md:py-8 drop-shadow-lg">
              "A people without the knowledge of their past history, origin and culture is like a tree without roots."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Traditional Techniques & Craftsmanship */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute left-0 top-0 w-64 h-64 kente-pattern opacity-5 -ml-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">Traditional <span className="text-terracotta">Techniques</span></h2>
            <p className="text-xl text-foreground/60 font-serif italic max-w-2xl mx-auto">
              Preserving the mastery of our ancestors through hands-on learning and modern application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl xl:max-w-7xl mx-auto">
            {[
              { 
                title: 'Country Cloth Weaving', 
                desc: 'The intricate art of weaving hand-spun cotton into durable, beautiful fabric that tells the story of our tribes.',
                img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=600'
              },
              { 
                title: 'Palm Thatch Architecture', 
                desc: 'Sustainable building techniques using local materials that have kept our communities cool and sheltered for centuries.',
                img: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&q=80&w=600'
              },
              { 
                title: 'Natural Dyeing', 
                desc: 'Extracting vibrant colors from roots, bark, and leaves to create pigments that represent the Liberian landscape.',
                img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600'
              },
            ].map((tech, i) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group ${i === 2 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
              >
                <div className="relative aspect-square rounded-[2rem] overflow-hidden mb-8 shadow-xl">
                  <img
                    src={tech.img}
                    alt={tech.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-earth-dark/20 group-hover:bg-earth-dark/0 transition-colors"></div>
                </div>
                <h3 className="text-2xl font-display font-bold text-earth-dark mb-4 group-hover:text-terracotta transition-colors">{tech.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cultural Moment */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-terracotta font-bold uppercase tracking-widest text-sm mb-4 block">Featured Moment</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-8">
                The Rhythm of <span className="text-ochre">Resilience</span>
              </h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                This image captures a powerful moment during our annual Cultural Festival. It represents the vibrant energy and deep-rooted pride of the Liberian youth as they reclaim their heritage through traditional dance.
              </p>
              <p className="text-lg text-foreground/80 mb-8 leading-relaxed italic font-serif">
                "Our dance is not just movement; it is the heartbeat of our ancestors echoing through time."
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-cream">
                <img
                  src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=1000"
                  alt="Liberian Traditional Dance"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-terracotta text-white p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="text-sm font-bold uppercase tracking-widest mb-1">Location</p>
                <p className="font-display font-bold text-lg">Nimba County, Liberia</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tribes Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-start">
            <div className="md:w-1/3 sticky top-32">
              <h2 className="text-4xl font-display font-bold text-earth-dark mb-6">The 16 Tribes of Liberia</h2>
              <p className="text-lg text-foreground/70 leading-relaxed mb-8">
                Liberia is home to 16 major indigenous ethnic groups, each with its own language and unique cultural practices. We celebrate this diversity as the foundation of our national unity.
              </p>
              <div className="w-20 h-1 bg-terracotta"></div>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {tribes.map((tribe, i) => (
                <motion.div
                  key={tribe.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-terracotta transition-colors"
                >
                  <h3 className="text-2xl font-display font-bold text-terracotta mb-4">{tribe.name}</h3>
                  <p className="text-foreground/70 leading-relaxed">{tribe.desc}</p>
                </motion.div>
              ))}
              <div className="bg-terracotta/5 p-8 rounded-2xl border border-terracotta/20 flex items-center justify-center text-center">
                <p className="font-serif italic text-earth-dark">And many more, each contributing to the beautiful mosaic of Liberia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traditions Section */}
      <section className="py-24 bg-earth-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Liberian Traditions We Promote</h2>
            <p className="text-xl text-cream/70 font-serif italic">
              We actively work to ensure that these core pillars of our culture are not lost to time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {traditions.map((tradition, i) => (
              <motion.div
                key={tradition.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="text-ochre font-display font-bold text-4xl opacity-50">0{i + 1}</div>
                <div>
                  <h3 className="text-2xl font-display font-bold mb-4">{tradition.title}</h3>
                  <p className="text-cream/60 leading-relaxed text-lg">{tradition.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Proverbs Carousel */}
      <section className="py-24 bg-earth-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 cultural-pattern opacity-10"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Ancestral <span className="text-ochre">Wisdom</span></h2>
            <p className="text-lg text-cream/60 font-serif italic">Proverbs that guide our leadership and community.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "If you want to go fast, go alone. If you want to go far, go together.", origin: "African Proverb" },
              { text: "The ruin of a nation begins in the homes of its people.", origin: "Liberian Wisdom" },
              { text: "A child who washes his hands clean can eat with elders.", origin: "Traditional Proverb" },
              { text: "Knowledge is like a garden: if it is not cultivated, it cannot be harvested.", origin: "Guinean/Liberian Proverb" },
            ].map((proverb, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-10 rounded-[2rem] relative group hover:bg-white/10 transition-all"
              >
                <Quote className="absolute top-6 right-6 text-ochre/20 group-hover:text-ochre/40 transition-colors" size={48} />
                <p className="text-2xl font-serif italic mb-6 leading-relaxed">"{proverb.text}"</p>
                <p className="text-sm font-bold uppercase tracking-widest text-ochre">— {proverb.origin}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-4">Cultural <span className="text-terracotta">Gallery</span></h2>
            <p className="text-lg text-foreground/60 font-serif italic">A visual journey through the heart of Liberia.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto">
            {galleryItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative group overflow-hidden rounded-3xl shadow-sm aspect-square md:aspect-video`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-ochre text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                  <h3 className="text-white text-xl font-display font-bold">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Proverbs Section */}
      <section className="py-24 bg-cream cultural-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Wisdom from Our Ancestors</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Timeless truths passed down through generations.</p>
          </div>

          <div className="space-y-8">
            {proverbs.map((proverb, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-border flex flex-col md:flex-row gap-8 items-center"
              >
                <div className="md:w-2/3">
                  <p className="text-2xl font-serif italic text-earth-dark mb-4">"{proverb.text}"</p>
                  <Separator className="my-4 bg-terracotta/20" />
                  <p className="text-foreground/60 text-sm uppercase tracking-widest font-bold">Meaning</p>
                  <p className="text-lg text-foreground/80 mt-2">{proverb.meaning}</p>
                </div>
                <div className="md:w-1/3 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-ochre/10 flex items-center justify-center text-ochre">
                    <span className="text-4xl font-display font-bold">W</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="py-24 bg-liberia-red text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-8">Carry the Torch</h2>
          <p className="text-xl text-cream/80 mb-12 leading-relaxed">
            Our culture is not a museum piece; it is a living, breathing guide for our future. Join us in celebrating and preserving the legacy of Liberia.
          </p>
          <div className="flex justify-center gap-6">
            <button className="bg-white text-liberia-red hover:bg-cream px-8 py-4 rounded-full font-bold transition-colors">
              Join a Workshop
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-liberia-red px-8 py-4 rounded-full font-bold transition-colors">
              Donate to Heritage Fund
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
