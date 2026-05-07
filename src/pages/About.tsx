import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Logo from '../components/Logo';

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black pt-32 pb-20 relative overflow-hidden">
      {/* Background Graphics */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-white/5 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-8 relative z-10"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Accepting new projects for Q3
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">We don’t just build websites we build stores that sell.</h1>
          <div className="space-y-6">
            <p className="text-xl text-zinc-400 leading-relaxed">
              Agekasri was created with one clear purpose: to help ecommerce brands stop losing customers due to poor design and weak user experience. In a world where attention is short and competition is high, your store needs more than just good visuals it needs to perform.
            </p>
            <p className="text-xl text-zinc-400 leading-relaxed">
              We combine clean, modern design with a deep understanding of user behavior to create experiences that feel effortless and drive real results. Every section, every page, every detail is built with one goal in mind turning visitors into customers.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 flex items-center justify-center"
          >
            <Logo className="scale-[2.5]" />
          </motion.div>
          <div className="flex flex-col justify-center space-y-12">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Our Philosophy</h3>
              <div className="space-y-4">
                <p className="text-zinc-400 leading-relaxed">
                  We believe great design should feel natural, not forced.
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  A well-designed store doesn’t confuse users it guides them. From the first click to the final checkout, everything should feel smooth, clear, and intentional. That’s why we focus on structure, clarity, and simplicity so your customers know exactly what to do next.
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  No clutter. Just smart design that works.
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">The Team</h3>
              <div className="space-y-4">
                <p className="text-zinc-400 leading-relaxed">
                  We are a focused team of designers, developers, and ecommerce specialists who care about one thing results.
                </p>
                <p className="text-zinc-400 leading-relaxed">
                  By keeping our team lean, we stay fast, involved, and detail-oriented. Every project gets personal attention, and nothing is left on autopilot. We don’t believe in mass production we believe in doing fewer projects, but doing them right.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-white/10 py-16">
          {[
            { label: 'Founded', value: '2025' },
            { label: 'Stores Built', value: '200+' },
            { label: 'Revenue Generated', value: '₹196+ Crore' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{stat.value}</div>
              <div className="text-zinc-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
