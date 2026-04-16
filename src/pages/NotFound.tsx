import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-24 relative overflow-hidden">
      <div className="absolute inset-0 cultural-pattern opacity-10"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center relative z-10"
      >
        <div className="text-9xl font-display font-bold text-terracotta mb-8 opacity-20">404</div>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-earth-dark mb-6">
          Lost in the <span className="text-ochre">Village</span>?
        </h1>
        <p className="text-xl text-foreground/60 font-serif italic mb-12 leading-relaxed">
          The path you're looking for doesn't seem to exist. Let's get you back to the Palava Hut.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link to="/">
            <Button size="lg" className="bg-terracotta hover:bg-terracotta/90 text-white rounded-full px-10 py-7 text-lg">
              <Home className="mr-2" size={20} /> Back to Home
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="border-earth-dark text-earth-dark hover:bg-earth-dark hover:text-white rounded-full px-10 py-7 text-lg"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="mr-2" size={20} /> Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
