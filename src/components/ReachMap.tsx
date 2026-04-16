import { motion } from 'motion/react';

const counties = [
  { name: 'Montserrado', x: '45%', y: '60%' },
  { name: 'Nimba', x: '70%', y: '40%' },
  { name: 'Lofa', x: '60%', y: '20%' },
  { name: 'Grand Bassa', x: '50%', y: '70%' },
  { name: 'Maryland', x: '90%', y: '85%' },
  { name: 'Grand Gedeh', x: '80%', y: '65%' },
  { name: 'Bong', x: '55%', y: '45%' },
];

export default function ReachMap() {
  return (
    <div className="relative w-full aspect-[4/3] bg-muted rounded-3xl overflow-hidden border border-border">
      {/* Simple SVG Map Representation of Liberia */}
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full opacity-20"
        fill="currentColor"
      >
        <path d="M50,150 Q100,50 200,80 T350,150 T300,250 T150,280 T50,150" />
      </svg>

      <div className="absolute inset-0 p-4 md:p-8">
        <div className="flex justify-between items-start mb-4 md:mb-8">
          <div>
            <h3 className="text-lg md:text-2xl font-display font-bold text-earth-dark">Our Reach</h3>
            <p className="text-[10px] md:text-sm text-foreground/60 uppercase tracking-widest font-bold">Across 15 Counties</p>
          </div>
          <div className="bg-terracotta text-white px-3 py-1 md:px-4 md:py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest">
            Active
          </div>
        </div>

        {/* Animated Pulse Points */}
        {counties.map((county, i) => (
          <motion.div
            key={county.name}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="absolute"
            style={{ left: county.x, top: county.y }}
          >
            <div className="relative group">
              <div className="w-4 h-4 bg-terracotta rounded-full shadow-lg"></div>
              <div className="absolute inset-0 w-4 h-4 bg-terracotta rounded-full animate-ping opacity-75"></div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-earth-dark text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {county.name}
              </div>
            </div>
          </motion.div>
        ))}

        <div className="absolute bottom-8 left-8 right-8 bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-border shadow-sm">
          <p className="text-sm text-foreground/70 leading-relaxed">
            From the bustling streets of Monrovia to the remote villages of Maryland, our programs are designed to reach every young Liberian.
          </p>
        </div>
      </div>
    </div>
  );
}
