import { motion } from 'framer-motion';

const services = [
  { title: 'Wedding Decoration', desc: 'Grand setups for your special day.', image: '/images/hero-bg.png' },
  { title: 'Haldi Decoration', desc: 'Vibrant and joyous Haldi mandaps.', image: '/images/haldi-setup.png' },
  { title: 'Reception Decoration', desc: 'Elegant and sophisticated evening themes.', image: '/images/about-decor.png' },
  { title: 'Floral Decoration', desc: 'Exquisite fresh and artificial floral art.', image: '/images/hero-bg.png' },
  { title: 'Mehndi Decoration', desc: 'Colorful and traditional Mehndi setups.', image: '/images/haldi-setup.png' },
  { title: 'Stage Decoration', desc: 'Majestic center stage designs.', image: '/images/about-decor.png' },
  { title: 'Corporate Events', desc: 'Professional setups for corporate gatherings.', image: '/images/hero-bg.png' },
  { title: 'Theme-Based', desc: 'Custom themes tailored to your vision.', image: '/images/haldi-setup.png' },
  { title: 'Birthday Decoration', desc: 'Fun and creative birthday parties.', image: '/images/about-decor.png' },
  { title: 'Anniversary Decoration', desc: 'Romantic setups for milestones.', image: '/images/hero-bg.png' },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-matte text-pearl relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gold mb-4"
          >
            Our Premium Services
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gold mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-black/40 border border-gold/20 overflow-hidden hover:border-gold transition-colors duration-300"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-matte/30 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 relative z-20 bg-gradient-to-t from-matte via-matte/90 to-transparent -mt-12 pt-12">
                <h3 className="text-xl font-serif font-bold text-gold mb-2 group-hover:text-pearl transition-colors">{service.title}</h3>
                <p className="text-sm text-pearl/70 mb-4 font-light">{service.desc}</p>
                <a href="#contact" className="inline-block text-gold text-sm uppercase tracking-wider font-bold hover:text-pearl transition-colors">
                  Learn More →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
