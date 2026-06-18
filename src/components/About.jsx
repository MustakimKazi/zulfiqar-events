import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const features = [
  'Customized Event Concepts',
  'Premium Materials Only',
  'Experienced Creative Team',
  'Affordable Luxury Packages',
  'On-Time Execution — Always',
  'Complete End-to-End Management'
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold[0.03] rounded-full blur-[150px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-brand/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-luxury">
              <img src="/images/about-decor.png" alt="Luxury Event Setup" className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover" />
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full rounded-3xl border-2 border-brand/20 z-0" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-6 lg:right-6 z-20 glass-card-premium rounded-2xl p-5 shadow-luxury"
            >
              <div className="text-3xl font-serif font-bold text-gradient-gold">500+</div>
              <div className="text-sm text-neutral-600 font-medium">Events Delivered</div>
              <div className="text-xs text-neutral-400 mt-1">Across Nagpur & Beyond</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Our Story</span>
            </div>

            <h2 className="text-heading font-serif font-bold text-neutral-900 mb-6">
              About <span className="text-gradient-gold">Zulfiqar Events</span>
            </h2>

            <p className="text-neutral-600 text-lg leading-relaxed mb-4">
              At Zulfiqar Events, we transform ordinary spaces into unforgettable celebrations. From intimate family gatherings to grand wedding productions, our creative team designs experiences that leave lasting memories.
            </p>
            <p className="text-neutral-500 leading-relaxed mb-8">
              Based in Nagpur, Maharashtra, we&apos;ve been crafting extraordinary celebrations for over 5 years. Every event we touch is infused with creativity, precision, and a deep understanding of what makes moments truly special.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10"
            >
              {features.map((feature, index) => (
                <motion.div key={index} variants={itemVariants} className="flex items-center gap-3">
                  <FaCheckCircle className="text-gold flex-shrink-0" size={16} />
                  <span className="text-sm font-medium text-neutral-700">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary">
                Get Free Quote
              </a>
              <a href="#reviews" className="btn-secondary">
                Read Reviews
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
