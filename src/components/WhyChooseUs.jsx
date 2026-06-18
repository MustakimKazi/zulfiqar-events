import { motion } from 'framer-motion';
import { FaShieldAlt, FaTruck, FaAward, FaHeadset, FaClock, FaThumbsUp } from 'react-icons/fa';

const features = [
  { icon: FaAward, title: 'Premium Quality', desc: 'Only top-grade flowers, fabrics & props — no compromises.', stat: '100%' },
  { icon: FaTruck, title: 'Same-Day Setup', desc: 'Need it today? We deliver. Available for last-minute bookings.', stat: '4hr' },
  { icon: FaHeadset, title: '24/7 Support', desc: 'Our team is always available to answer your queries.', stat: '24/7' },
  { icon: FaShieldAlt, title: 'Satisfaction Guaranteed', desc: "Not happy? We'll fix it on the spot — that's our promise.", stat: '100%' },
  { icon: FaClock, title: 'Always On Time', desc: 'Punctual execution, every single time, without excuses.', stat: '5yr' },
  { icon: FaThumbsUp, title: '500+ Events Done', desc: 'Trusted by hundreds of families across Nagpur & beyond.', stat: '500+' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-brand/5 rounded-full blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gold/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Why Us</span>
            <div className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-heading font-serif font-bold text-neutral-900 mb-4"
          >
            Why <span className="text-gradient-gold">500+ Families</span> Trust Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 text-lg"
          >
            We don&apos;t just decorate spaces — we create stories.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative glass-card-premium rounded-2xl p-8 hover:shadow-glass-lg border border-transparent hover:border-[#C5A55A]/20 transition-all duration-300"
              >
                <div className="absolute top-6 right-6 text-2xl font-serif font-bold text-neutral-200 group-hover:text-gold/20 transition-colors">
                  {feature.stat}
                </div>

                <div className="w-14 h-14 rounded-2xl gradient-brand flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-md">
                  <Icon className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 mb-2">{feature.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
