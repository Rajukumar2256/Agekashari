import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { CheckCircle2, Zap, BarChart3, Infinity, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useRef, useEffect } from 'react';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleBookCall = (e: React.MouseEvent) => {
    e.preventDefault();
    if (window.Calendly) {
      window.Calendly.showPopupWidget('https://calendly.com/srivastavakali8/new-meeting');
    } else {
      window.open('https://calendly.com/srivastavakali8/new-meeting', '_blank');
    }
  };

  const springConfig = { damping: 25, stiffness: 150 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX - innerWidth / 2);
      mouseY.set(clientY - innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const rotateSlow = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.3]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black pt-32 overflow-hidden">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-20 text-center z-10">
        {/* Dynamic Mouse-following Glow */}
        <motion.div 
          style={{ 
            x: mouseXSpring, 
            y: mouseYSpring,
            translateX: '-50%',
            translateY: '-50%'
          }}
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -z-20 pointer-events-none" 
        />

        {/* Mouse-reactive Grid */}
        <motion.div 
          style={{ 
            x: useTransform(mouseXSpring, (v) => v * 0.05),
            y: useTransform(mouseYSpring, (v) => v * 0.05),
          }}
          className="absolute inset-0 -z-15 opacity-20 pointer-events-none"
        >
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </motion.div>

        <motion.div 
          style={{ y: y3, opacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl -z-10" 
        />
        
        {/* Floating Graphics */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.div
            style={{ 
              y: useTransform([y1, mouseYSpring], ([y, my]) => (y as number) + (my as number) * 0.05),
              x: useTransform(mouseXSpring, (v) => v * 0.05),
              rotate 
            }}
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-[5%] w-24 h-24 border border-white/5 rounded-full"
          />
          <motion.div
            style={{ 
              y: useTransform([y2, mouseYSpring], ([y, my]) => (y as number) + (my as number) * -0.05),
              x: useTransform(mouseXSpring, (v) => v * -0.05),
              rotate: -rotate 
            }}
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-0 right-[5%] w-32 h-32 border border-white/5 rounded-3xl"
          />
          <motion.div
            style={{ 
              y: useTransform([y4, mouseYSpring], ([y, my]) => (y as number) + (my as number) * 0.02),
              x: useTransform(mouseXSpring, (v) => v * 0.02),
              rotate: rotateSlow 
            }}
            className="absolute top-1/4 right-[15%] w-16 h-16 border border-white/5 rounded-full opacity-20"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-zinc-300 mb-8 relative z-10"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Accepting new projects for Q3
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter text-white mb-8 leading-[1.1] relative z-10"
        >
          We Build What Converts,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
            You Build What Lasts
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-zinc-400 max-w-2xl mx-auto mb-12 relative z-10"
        >
          We design and develop high-converting Shopify stores that turn visitors into loyal customers. Stop losing sales to bad design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
        >
          <button
            onClick={handleBookCall}
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-white/10"
          >
            Book a Call
          </button>
          <Link
            to="/pricing"
            className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border border-white/10 shadow-lg shadow-white/10"
          >
            See Plans
          </Link>
        </motion.div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-32 max-w-7xl mx-auto px-6 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 tracking-tighter">Selected Works</h2>
            <p className="text-zinc-400 text-lg">We've helped hundreds of brands scale their revenue through intentional design and high-performance development.</p>
          </div>
          <Link to="/services" className="group flex items-center gap-2 text-white font-medium hover:text-zinc-300 transition-colors">
            View all services
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: 'Lumina Beauty',
              category: 'Shopify Design & Dev',
              link: '#'
            },
            {
              title: 'Vesper Athletics',
              category: 'Conversion Optimization',
              link: '#'
            },
            {
              title: 'Aura Home',
              category: 'Brand Identity & UI/UX',
              link: '#'
            },
            {
              title: 'Nova Skincare',
              category: 'Shopify Store Design',
              link: '#'
            }
          ].map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-display font-bold mb-1">{project.title}</h3>
                  <p className="text-zinc-500">{project.category}</p>
                </div>
              </div>
              <Link to={project.link} className="absolute inset-0 z-10" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="border-y border-white/10 bg-zinc-950/50 py-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-zinc-500 font-medium mb-8 uppercase tracking-widest">
            Trusted by fast-growing ecommerce brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale">
            {/* Placeholder logos */}
            {['Lumina', 'Aura', 'Vesper', 'Nova', 'Zenith', 'Auralis', 'Vantor', 'Elyra', 'Zenvy', 'Orvian'].map((brand) => (
              <div key={brand} className="text-2xl font-display font-bold text-white">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 max-w-7xl mx-auto px-6 relative overflow-hidden">
        <motion.div 
          style={{ y: y2, opacity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] -z-10" 
        />
        
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Everything you need to scale</h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">We don't just build websites. We build conversion machines optimized for growth.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {[
            { icon: BarChart3, title: 'Conversion Focused', desc: 'Every pixel is designed to increase your store\'s conversion rate.' },
            { icon: Zap, title: 'Lightning Fast', desc: 'Optimized code and assets for sub-second page load times.' },
            { icon: Infinity, title: 'Unlimited Revisions', desc: 'We keep refining until you are 100% satisfied with the result.' },
            { icon: CheckCircle2, title: 'Transparent Pricing', desc: 'No hidden fees or surprise costs. What you see is what you pay.' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-all duration-300"
            >
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 8 }}
                className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-all duration-300"
              >
                <feature.icon className="w-6 h-6" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-white transition-colors">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-32 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-white font-bold tracking-[0.2em] text-sm mb-4 uppercase">Our Process</div>
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter text-white">Three Steps to Dominance</h2>
            <p className="text-zinc-400 text-xl leading-relaxed">A systematic approach that transforms your vision into a revenue-generating machine.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: '01', title: 'Share your vision', desc: 'Book a call and tell us about your brand, goals, and target audience.' },
              { step: '02', title: 'Receive design quickly', desc: 'Get your first high-fidelity design concepts within days.' },
              { step: '03', title: 'Revise until perfect', desc: 'We iterate on the design until it perfectly matches your vision.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:bg-zinc-900 transition-colors group"
              >
                <div className="text-4xl font-display font-bold text-zinc-800 mb-6 group-hover:text-white/20 transition-colors">{item.step}</div>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-20">Don't just take our word for it</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { 
              name: 'Arjun Mehta', 
              role: 'Founder, Desi Threads', 
              text: 'Agekasri built our Shopify store from scratch and the results are amazing. Our sales have grown 3x in just 3 months.'
            },
            { 
              name: 'Priya Sharma', 
              role: 'CEO, Organic Veda', 
              text: 'The team is highly professional and understands the ecommerce landscape perfectly. Highly recommended for Shopify development.'
            },
            { 
              name: 'Rohan Gupta', 
              role: 'Director, TechGadget India', 
              text: 'Their focus on conversion optimization helped us reduce cart abandonment by 40%. Best decision for our brand growth.'
            }
          ].map((testimonial, i) => (
            <div key={i} className="p-8 rounded-3xl bg-zinc-900/50 border border-white/5">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-white text-white" />)}
              </div>
              <p className="text-lg text-zinc-300 mb-8">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-zinc-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 relative overflow-hidden bg-black">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div 
            style={{ y: y1, rotate }}
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-[120px]"
          />
          <motion.div 
            style={{ y: y2, rotate: -rotate }}
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-48 -right-48 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px]"
          />
          
          {/* Grid Pattern */}
          <motion.div 
            style={{ y: y1, backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
            className="absolute inset-0 opacity-20" 
          />
          
          {/* Floating Elements */}
          <motion.div
            style={{ y: y1, rotate }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-[10%] w-12 h-12 border border-white/10 rounded-xl rotate-12"
          />
          <motion.div
            style={{ y: y2, rotate: -rotate }}
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 left-[10%] w-16 h-16 border border-white/10 rounded-full"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter text-white">Ready to scale your ecommerce brand?</h2>
            <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">Stop leaving money on the table with a sub-par website. Let's build a store that converts.</p>
            <button
              onClick={handleBookCall}
              className="inline-flex items-center justify-center px-10 py-5 text-lg font-semibold text-black bg-white rounded-full hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 gap-2 shadow-2xl shadow-white/10"
            >
              Book a Strategy Call
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
