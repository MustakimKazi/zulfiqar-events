import { motion } from 'framer-motion';

const steps = [
  { num: '01', title: 'Share Your Vision', desc: 'Tell us about your dream event — the theme, the vibe, the budget.' },
  { num: '02', title: 'Free Consultation', desc: 'Meet our creative team for a personalized design session.' },
  { num: '03', title: 'Design Approval', desc: 'Review our custom concepts, 3D visuals, and finalize the plan.' },
  { num: '04', title: 'Flawless Execution', desc: 'We bring your dream to life with precision and passion.' },
  { num: '05', title: 'Celebrate!', desc: 'Sit back, relax, and enjoy your perfectly crafted celebration.' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const BookingProcess = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-brand/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">How It Works</span>
            <div className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-heading font-serif font-bold text-neutral-900 mb-4"
          >
            5 Simple Steps to Your <span className="text-gradient-gold">Dream Event</span>
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute left-[39px] top-8 bottom-8 w-px bg-gradient-to-b from-gold via-gold/50 to-gold/10" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8 md:space-y-6"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={stepVariants}
                className="flex gap-6 items-start group"
              >
                <div className="relative z-10 flex-shrink-0 w-20 h-20 rounded-2xl glass-card-premium border border-transparent group-hover:border-gold/30 flex items-center justify-center transition-all duration-300">
                  <span className="text-2xl font-serif font-bold text-neutral-300 group-hover:text-gold transition-colors">
                    {step.num}
                  </span>
                </div>

                <div className="flex-1 glass-card-premium rounded-2xl p-6 border border-transparent group-hover:border-gold/20 transition-all duration-300">
                  <h3 className="text-lg font-bold text-neutral-900 mb-1">{step.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="btn-gold">
            Start Your Journey
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingProcess;
