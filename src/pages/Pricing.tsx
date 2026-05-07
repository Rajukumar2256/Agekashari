import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Design Only',
    price: 'Contact to Unlock Pricing',
    desc: 'Perfect for brands with an in-house development team.',
    features: [
      'Homepage Design',
      'Clean & conversion-focused',
      'Product Page Layout Design',
      'Collection Page Design',
      'Mobile-Optimized Design',
      'Figma File (developer-ready)',
      'Basic Design Guidelines',
      '2 Rounds of Revisions',
      '10–14 Day Delivery'
    ]
  },
  {
    name: 'Full Build',
    price: 'Contact to Unlock Pricing',
    desc: 'The complete package. From concept to a live, converting store.',
    popular: true,
    features: [
      'Everything in Design Only',
      'Custom Shopify Theme Development',
      'App Setup & Integration',
      'Speed Optimization',
      'SEO Foundation',
      'Unlimited Revisions',
      '30-Day Delivery',
      '30 Days Post-Launch Support'
    ]
  },
  {
    name: 'Growth Partner',
    price: 'Contact to Unlock Pricing',
    desc: 'Ongoing design, development, and CRO for scaling brands.',
    features: [
      'Dedicated Design & Dev Team',
      'Continuous A/B Testing',
      'Monthly Performance Audits',
      'Priority Support',
      'Custom Feature Development',
      'Headless Architecture Options'
    ]
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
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
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">Simple, transparent pricing.</h1>
          <p className="text-xl text-zinc-400">
            No hidden fees. No surprises. Just high-quality work that delivers a return on investment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.popular 
                  ? 'bg-white text-black border-white' 
                  : 'bg-zinc-900/50 border-white/10 text-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-sm font-semibold rounded-full border border-white/20">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className={`text-2xl font-display font-bold mb-2 ${plan.popular ? 'text-black' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <p className={plan.popular ? 'text-zinc-600' : 'text-zinc-400'}>{plan.desc}</p>
              </div>
              <div className="mb-8">
                <span className="text-3xl md:text-4xl font-display font-bold block leading-tight">{plan.price}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.popular ? 'text-black' : 'text-white'}`} />
                    <span className={plan.popular ? 'text-zinc-800' : 'text-zinc-300'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="w-full py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] bg-white text-black hover:bg-zinc-200 shadow-lg shadow-white/10"
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-display font-bold mb-4">Have a specific requirement?</h3>
          <p className="text-zinc-400 mb-8">We also offer custom quotes for unique projects that don't fit into our standard packages.</p>
          <Link to="/contact" className="text-white font-semibold underline underline-offset-4 hover:text-zinc-300 transition-colors">
            Let's discuss your project
          </Link>
        </div>
      </div>
    </div>
  );
}
