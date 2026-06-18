import { motion } from 'framer-motion';
import { FaBirthdayCake, FaHeart, FaRing, FaSpa, FaBriefcase, FaBaby, FaGlassCheers, FaPalette, FaStar as FaStarIcon, FaMagic } from 'react-icons/fa';

const categories = [
  { name: 'Wedding', icon: FaRing, color: 'from-[#1B2A4A] to-[#2C4270]' },
  { name: 'Haldi', icon: FaSpa, color: 'from-[#C5A55A] to-amber-500' },
  { name: 'Mehndi', icon: FaPalette, color: 'from-emerald-600 to-teal-700' },
  { name: 'Reception', icon: FaGlassCheers, color: 'from-[#2C4270] to-[#1B2A4A]' },
  { name: 'Birthday', icon: FaBirthdayCake, color: 'from-sky-500 to-blue-600' },
  { name: 'Anniversary', icon: FaHeart, color: 'from-[#C5A55A] to-[#a68a3a]' },
  { name: 'Baby Shower', icon: FaBaby, color: 'from-cyan-500 to-blue-500' },
  { name: 'Corporate', icon: FaBriefcase, color: 'from-slate-600 to-slate-800' },
  { name: 'Floral Art', icon: FaMagic, color: 'from-teal-500 to-emerald-600' },
  { name: 'Stage Design', icon: FaStarIcon, color: 'from-amber-500 to-[#C5A55A]' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const Categories = () => {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-[120px]" />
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
            <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Our Services</span>
            <div className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-heading font-serif font-bold text-neutral-900 mb-4"
          >
            Every Celebration, <span className="text-gradient-gold">Perfected</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 text-lg"
          >
            From intimate family gatherings to grand productions — we craft experiences that last a lifetime.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6"
        >
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                href="#packages"
                className="group relative flex flex-col items-center p-6 md:p-8 rounded-2xl glass-card-premium hover:bg-white/80 border border-transparent hover:border-[#C5A55A]/20 transition-all duration-300 cursor-pointer"
              >
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-md`}>
                  <Icon className="text-xl md:text-2xl" />
                </div>
                <h3 className="text-sm md:text-base font-semibold text-neutral-800 group-hover:text-brand transition-colors text-center">
                  {cat.name}
                </h3>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
