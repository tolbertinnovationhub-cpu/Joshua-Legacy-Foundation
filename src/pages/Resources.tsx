import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { FileText, Download, BookOpen, Video, ArrowRight } from 'lucide-react';

const resources = [
  {
    title: 'Annual Impact Report 2025',
    type: 'Report',
    size: '4.2 MB',
    desc: 'A comprehensive look at our achievements, challenges, and financial transparency over the past year.',
    icon: FileText,
  },
  {
    title: 'STEMACH Curriculum Guide',
    type: 'Educational',
    size: '12.5 MB',
    desc: 'An overview of our signature methodology blending STEM with Liberian cultural heritage.',
    icon: BookOpen,
  },
  {
    title: 'Cultural Preservation Toolkit',
    type: 'Guide',
    size: '8.1 MB',
    desc: 'Practical tools and techniques for communities to document and preserve their local traditions.',
    icon: Download,
  },
  {
    title: 'Youth Leadership Handbook',
    type: 'Manual',
    size: '5.7 MB',
    desc: 'A guide for young Liberians on ethical leadership, community service, and personal growth.',
    icon: FileText,
  },
];

export default function Resources() {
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
              Knowledge <span className="text-earth-dark">Hub</span>
            </h1>
            <p className="text-xl text-cream/80 font-serif italic leading-relaxed">
              Explore our library of reports, guides, and educational materials. We believe in sharing knowledge to empower the entire nation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Resource Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, i) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2rem] shadow-sm border border-border group hover:border-ochre transition-colors flex flex-col sm:flex-row gap-8"
              >
                <div className="w-20 h-20 bg-muted rounded-2xl flex items-center justify-center text-ochre shrink-0 group-hover:scale-110 transition-transform">
                  <resource.icon size={40} />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-ochre mb-2 block">{resource.type}</span>
                      <h2 className="text-2xl font-display font-bold text-earth-dark">{resource.title}</h2>
                    </div>
                    <span className="text-xs text-foreground/40 font-bold">{resource.size}</span>
                  </div>
                  <p className="text-foreground/70 mb-8 leading-relaxed">
                    {resource.desc}
                  </p>
                  <Button className="bg-ochre hover:bg-ochre/90 text-white rounded-full px-8">
                    <Download className="mr-2" size={18} /> Download PDF
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Resources */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-earth-dark mb-4">Video Library</h2>
            <p className="text-lg text-foreground/60 font-serif italic">Watch our stories and educational content in action.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'The STEMACH Journey', duration: '12:45', img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600' },
              { title: 'Preserving Bassa Vah', duration: '08:20', img: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600' },
              { title: 'Youth Leadership 2025', duration: '15:10', img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600' },
            ].map((video) => (
              <div key={video.title} className="group cursor-pointer">
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
                  <img
                    src={video.img}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-earth-dark/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-ochre">
                      <Video size={32} />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-earth-dark/80 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-lg font-display font-bold text-earth-dark group-hover:text-ochre transition-colors">{video.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request More Info */}
      <section className="py-24 bg-earth-dark text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-display font-bold mb-6">Can't find what you're looking for?</h2>
          <p className="text-xl text-cream/70 mb-10 font-serif italic">
            If you need specific data, reports, or educational materials not listed here, please get in touch with our team.
          </p>
          <Button size="lg" className="bg-ochre hover:bg-ochre/90 text-white rounded-full px-10 py-7 text-lg">
            Contact Our Resource Team <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>
    </div>
  );
}
