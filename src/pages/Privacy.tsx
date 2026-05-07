import { motion } from 'motion/react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 flex items-center gap-4">
            <span className="text-3xl md:text-5xl">📄</span> Privacy Policy & Terms of Use
          </h1>
          <p className="text-xl text-zinc-400">
            Last Updated: April 2026
          </p>
          <p className="mt-8 text-lg text-zinc-300 leading-relaxed">
            Welcome to Agekasri (Agekasri.in).<br />
            By accessing this website or using our services, you agree to the terms outlined below.
          </p>
        </motion.div>

        <div className="prose prose-invert max-w-none space-y-12 text-zinc-300">
          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">1. Information We Collect</h2>
            <p className="leading-relaxed">
              We may collect basic details such as your name, phone number, email address, and project-related information.
            </p>
            <p className="mt-4">
              This information is collected only when you voluntarily share it with us.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">2. How We Use Your Information</h2>
            <p className="leading-relaxed">
              Your information is used to understand your requirements and deliver services effectively.
            </p>
            <p className="mt-4">
              It also helps us maintain clear communication throughout the project.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">3. Data Protection & Privacy</h2>
            <p className="leading-relaxed">
              We ensure that your data is kept secure and handled with complete confidentiality.
            </p>
            <p className="mt-4">
              Your personal information is never sold, rented, or shared with third parties.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">4. Data Retention</h2>
            <p className="leading-relaxed">
              All collected information is retained only for the duration of the project.
            </p>
            <p className="mt-4">
              Once the work is completed, data is securely removed from our systems.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">5. Our Services</h2>
            <p className="leading-relaxed">
              Agekasri provides website design, Shopify store development, and related digital services.
            </p>
            <p className="mt-4">
              Each project is customized based on individual business requirements.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">6. Payments</h2>
            <p className="leading-relaxed">
              All payments are processed online through secure methods.
            </p>
            <p className="mt-4">
              Project pricing and payment structure are discussed and finalized before starting.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">7. Project Timelines</h2>
            <p className="leading-relaxed">
              Design projects are typically completed within 10–14 working days.
            </p>
            <p className="mt-4">
              Full website builds may take up to 30 working days.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">8. Delay Responsibility</h2>
            <p className="leading-relaxed">
              Delays caused due to late content, approvals, or feedback from the client may affect timelines.
            </p>
            <p className="mt-4">
              In such cases, Agekasri will not be responsible for project delays.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">9. Revisions</h2>
            <p className="leading-relaxed">
              Revisions are provided based on the selected service plan.
            </p>
            <p className="mt-4">
              Any additional changes beyond the scope may involve extra charges.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">10. Refund Policy</h2>
            <p className="leading-relaxed">
              All payments made are strictly non-refundable.
            </p>
            <p className="mt-4">
              Once the project is initiated, cancellations will not be eligible for any refund.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">11. Client Responsibilities</h2>
            <p className="leading-relaxed">
              Clients are expected to provide all necessary content, inputs, and approvals on time.
            </p>
            <p className="mt-4">
              Smooth communication ensures timely and effective project delivery.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">12. Intellectual Property</h2>
            <p className="leading-relaxed">
              Final deliverables are shared after full payment completion.
            </p>
            <p className="mt-4">
              Agekasri retains the right to showcase completed work for portfolio purposes.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">13. Disclaimer</h2>
            <p className="leading-relaxed">
              We do not guarantee specific outcomes such as sales, traffic, or revenue.
            </p>
            <p className="mt-4">
              Results may vary depending on multiple external business factors.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">14. Limitation of Liability</h2>
            <p className="leading-relaxed">
              Agekasri will not be held liable for any direct or indirect losses.
            </p>
            <p className="mt-4">
              Use of our services is at your own discretion and responsibility.
            </p>
          </section>

          <section className="border-b border-white/5 pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">15. Cookies</h2>
            <p className="leading-relaxed">
              We may use cookies to enhance your browsing experience.
            </p>
            <p className="mt-4">
              These help us understand user behavior and improve website performance.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">16. Contact Us</h2>
            <p className="leading-relaxed">
              For any queries or support, feel free to reach out to us.
            </p>
            <div className="mt-6 p-8 bg-zinc-900/50 border border-white/5 rounded-3xl">
              <p className="font-semibold text-white text-lg mb-2">Agekasri</p>
              <a href="mailto:the.agekasri@gmail.com" className="text-white hover:text-zinc-300 transition-colors block mb-1">
                📧 the.agekasri@gmail.com
              </a>
              <p className="text-zinc-400">Phone Call: +91 9696747606</p>
            </div>
          </section>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-12 border-t border-white/10 text-center"
          >
            <p className="text-lg font-semibold text-white">
              By continuing to use this website, you acknowledge and agree to all the terms mentioned above.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
