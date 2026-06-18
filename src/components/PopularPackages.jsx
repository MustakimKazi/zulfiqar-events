import { motion } from 'framer-motion';
import { FaStar, FaHeart, FaRegHeart, FaFire, FaCrown, FaBolt } from 'react-icons/fa';
import { useState } from 'react';

const packages = [
  { id: 1, title: 'Grand Wedding Mandap', price: '₹24,999', original: '₹34,999', rating: 5.0, reviews: 87, image: '/images/wedding.png', tag: 'Premium', tagIcon: FaCrown, tagColor: 'bg-gradient-to-r from-amber-600 to-yellow-500' },
  { id: 2, title: 'Floating Marigold Haldi', price: '₹7,999', original: '₹11,999', rating: 4.9, reviews: 124, image: '/images/haldi-setup.png', tag: 'Bestseller', tagIcon: FaFire, tagColor: 'bg-gradient-to-r from-brand to-brand-400' },
  { id: 3, title: 'Rose Gold Birthday Bash', price: '₹3,499', original: '₹5,499', rating: 4.8, reviews: 210, image: '/images/birthday.png', tag: 'Trending', tagIcon: FaBolt, tagColor: 'bg-gradient-to-r from-brand-400 to-brand' },
  { id: 4, title: 'Royal Mehndi Lounge', price: '₹8,999', original: '₹12,999', rating: 4.9, reviews: 98, image: '/images/mehndi.png', tag: '', tagIcon: null, tagColor: '' },
  { id: 5, title: 'Crystal Reception Setup', price: '₹19,999', original: '₹28,999', rating: 5.0, reviews: 56, image: '/images/reception.png', tag: 'Premium', tagIcon: FaCrown, tagColor: 'bg-gradient-to-r from-amber-600 to-yellow-500' },
  { id: 6, title: 'Romantic Anniversary', price: '₹2,499', original: '₹3,999', rating: 4.8, reviews: 156, image: '/images/anniversary.png', tag: 'Popular', tagIcon: FaFire, tagColor: 'bg-gradient-to-r from-brand to-brand-400' },
  { id: 7, title: 'Corporate Gala Stage', price: '₹14,999', original: '₹19,999', rating: 4.7, reviews: 42, image: '/images/corporate.png', tag: '', tagIcon: null, tagColor: '' },
  { id: 8, title: 'Luxury Floral Entrance', price: '₹6,999', original: '₹9,999', rating: 4.9, reviews: 112, image: '/images/about-decor.png', tag: 'Bestseller', tagIcon: FaFire, tagColor: 'bg-gradient-to-r from-brand to-brand-400' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const PackageCard = ({ pkg, index }) => {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <motion.div
      variants={cardVariants}
      className="group bg-white/70 backdrop-blur-sm rounded-2xl overflow-hidden shadow-glass hover:shadow-luxury transition-all duration-500 border border-white/50 hover:border-[#C5A55A]/20"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {pkg.tag && (
          <div className={`absolute top-4 left-4 ${pkg.tagColor} text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md`}>
            {pkg.tagIcon && <pkg.tagIcon size={10} />}
            {pkg.tag}
          </div>
        )}

        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        >
          {wishlisted ? (
            <FaHeart className="text-brand" size={14} />
          ) : (
            <FaRegHeart className="text-neutral-500" size={14} />
          )}
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-2.5 bg-white/90 backdrop-blur-sm text-neutral-800 font-semibold text-sm rounded-xl hover:bg-white transition-colors shadow-lg">
            Quick View
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={11} className={i < Math.floor(pkg.rating) ? 'text-gold' : 'text-neutral-200'} />
            ))}
          </div>
          <span className="text-xs font-semibold text-neutral-800">{pkg.rating}</span>
          <span className="text-xs text-neutral-400">({pkg.reviews})</span>
        </div>

        <h3 className="font-semibold text-neutral-900 mb-3 group-hover:text-brand transition-colors leading-snug">
          {pkg.title}
        </h3>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-xl font-bold text-neutral-900">{pkg.price}</span>
          <span className="text-sm text-neutral-400 line-through">{pkg.original}</span>
          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            {Math.round((1 - parseInt(pkg.price.replace(/[₹,]/g, '')) / parseInt(pkg.original.replace(/[₹,]/g, ''))) * 100)}% OFF
          </span>
        </div>

        <button className="w-full py-3 rounded-xl font-semibold text-sm gradient-brand text-white hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200">
          Book Now
        </button>
      </div>
    </motion.div>
  );
};

const PopularPackages = () => {
  return (
    <section id="packages" className="section-padding bg-neutral-50 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-brand/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-3"
            >
              <div className="h-px w-8 bg-brand" />
              <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Handpicked</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-heading font-serif font-bold text-neutral-900 mb-2"
            >
              Popular Packages
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-neutral-500"
            >
              Curated setups loved by hundreds of happy families.
            </motion.p>
          </div>
          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#gallery"
            className="mt-4 sm:mt-0 text-brand font-semibold hover:underline underline-offset-4 transition-all"
          >
            View All Packages →
          </motion.a>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularPackages;
