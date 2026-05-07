import { motion, useScroll, useTransform } from 'motion/react';
import { ShoppingBag, Code2, LineChart, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';

const services = [
  {
    icon: ShoppingBag,
    title: 'Shopify Store Design',
    desc: 'Custom, high-converting Shopify themes designed from scratch to match your brand identity and maximize sales.',
    features: ['Custom Theme Development', 'Mobile-First Design', 'App Integration', 'Speed Optimization']
  },
  {
    icon: Code2,
    title: 'Website Development',
    desc: 'Headless commerce and custom web applications built with modern frameworks for ultimate performance and flexibility.',
    features: ['Next.js / React', 'Headless Shopify', 'Custom API Integration', 'CMS Setup']
  },
  {
    icon: LineChart,
    title: 'Conversion Optimization',
    desc: 'Data-driven improvements to your existing store to increase AOV, reduce cart abandonment, and boost overall conversion rate.',
    features: ['A/B Testing', 'User Journey Analysis', 'Checkout Optimization', 'Performance Audits']
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Intuitive user interfaces and seamless user experiences that keep your customers engaged and coming back for more.',
    features: ['Wireframing', 'Prototyping', 'Design Systems', 'Brand Identity']
  }
];

export default function Services() {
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
          className="absolute top-1/4 left-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">Expertise that drives revenue.</h1>
          <p className="text-xl text-zinc-400">
            Comprehensive ecommerce solutions designed to scale your brand and dominate your market.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-32">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 md:p-12 rounded-3xl bg-zinc-900/50 border border-white/5 group hover:bg-zinc-900 transition-colors"
            >
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 bg-zinc-900 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-white/5"
              >
                <service.icon className="w-8 h-8" />
              </motion.div>
              <h2 className="text-3xl font-display font-bold mb-4">{service.title}</h2>
              <p className="text-zinc-400 text-lg mb-8 leading-relaxed">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3 text-zinc-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="bg-white text-black rounded-3xl p-12 text-center">
          <h2 className="text-4xl font-display font-bold mb-6">Not sure what you need?</h2>
          <p className="text-xl text-zinc-600 mb-8 max-w-2xl mx-auto">
            Book a free discovery call and we'll audit your current setup and recommend the best path forward.
          </p>
          <button
            onClick={(e) => {
              e.preventDefault();
              if (window.Calendly) {
                window.Calendly.showPopupWidget('https://calendly.com/srivastavakali8/new-meeting');
              } else {
                window.open('https://calendly.com/srivastavakali8/new-meeting', '_blank');
              }
            }}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black bg-white rounded-full hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 gap-2 shadow-lg shadow-white/10"
          >
            Get a Free Audit
          </button>
        </div>
      </div>
    </div>
  );
}
