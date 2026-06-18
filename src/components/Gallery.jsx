import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpandAlt } from 'react-icons/fa';

const categories = ['All', 'Wedding', 'Haldi', 'Mehndi', 'Reception', 'Birthday', 'Corporate'];

const galleryItems = [
  { id: 1, category: 'Wedding', image: '/images/wedding.png', title: 'Royal Crystal Mandap', size: 'large' },
  { id: 2, category: 'Haldi', image: '/images/haldi-setup.png', title: 'Floating Marigold Haldi', size: 'small' },
  { id: 3, category: 'Birthday', image: '/images/birthday.png', title: 'Rose Gold Birthday', size: 'small' },
  { id: 4, category: 'Reception', image: '/images/reception.png', title: 'Crystal Dinner Reception', size: 'large' },
  { id: 5, category: 'Mehndi', image: '/images/mehndi.png', title: 'Mughal Mehndi Lounge', size: 'small' },
  { id: 6, category: 'Corporate', image: '/images/corporate.png', title: 'Corporate Summit Stage', size: 'small' },
  { id: 7, category: 'Wedding', image: '/images/about-decor.png', title: 'Floral Ballroom Setup', size: 'small' },
  { id: 8, category: 'Birthday', image: '/images/anniversary.png', title: 'Romantic Anniversary', size: 'large' },
  { id: 9, category: 'Haldi', image: '/images/hero-bg.png', title: 'Palace Haldi Setup', size: 'small' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = filter === 'All' ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="section-padding bg-neutral-50 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-brand/5 rounded-full blur-[120px]" />

      <div className="container-luxury relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-8 bg-brand" />
            <span className="text-brand text-sm font-semibold uppercase tracking-[0.2em]">Portfolio</span>
            <div className="h-px w-8 bg-brand" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-heading font-serif font-bold text-neutral-900 mb-4"
          >
            Our <span className="text-gradient-gold">Finest Work</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 text-lg"
          >
            A glimpse into the magic we create for our clients.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? 'gradient-brand text-white shadow-md'
                  : 'bg-white/70 backdrop-blur-sm text-neutral-600 border border-neutral-200 hover:border-brand hover:text-brand'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="relative group overflow-hidden rounded-2xl cursor-pointer break-inside-avoid shadow-glass hover:shadow-luxury transition-shadow duration-500"
                onClick={() => setSelected(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full object-cover transform group-hover:scale-105 transition-transform duration-700 ${
                    item.size === 'large' ? 'h-80 md:h-96' : 'h-56 md:h-72'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-white font-semibold text-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {item.title}
                  </span>
                  <span className="text-white/70 text-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {item.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
                  <FaExpandAlt size={14} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors flex items-center justify-center"
            >
              <FaTimes size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selected.image}
              alt={selected.title}
              className="max-w-5xl w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass-dark-premium rounded-2xl px-6 py-3 text-center">
              <h3 className="text-white font-semibold text-lg">{selected.title}</h3>
              <p className="text-white/60 text-sm">{selected.category}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
