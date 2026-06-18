import { motion } from 'framer-motion';

const concepts = [
  'Floating Marigold Pavilion',
  'Pearl White Floral Haldi',
  'Royal Mughal Haldi Setup',
  'Minimal Luxury Haldi Stage',
  'Bohemian Floral Haldi Lounge',
  'Golden Lotus Haldi Mandap'
];

const HaldiConcepts = () => {
  return (
    <section className="py-24 bg-beige text-matte relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold text-matte mb-4"
            >
              Featured <span className="text-gold">Haldi</span> Concepts
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-matte/70 font-light"
            >
              Discover our exclusive range of Haldi mandaps designed to bring vibrancy, elegance, and tradition to your pre-wedding festivities.
            </motion.p>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-6 md:mt-0"
          >
            <a href="#gallery" className="text-gold font-bold uppercase tracking-widest border-b border-gold hover:text-matte hover:border-matte transition-colors pb-1">
              Explore Gallery
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Concept List */}
          <div className="space-y-6">
            {concepts.map((concept, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex items-center p-4 border border-gold/30 hover:border-gold hover:bg-white transition-all cursor-pointer shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-gold/10 group-hover:bg-gold text-gold group-hover:text-white rounded-full transition-colors font-serif font-bold text-xl mr-6">
                  {index + 1}
                </div>
                <h4 className="text-xl font-serif text-matte group-hover:text-gold transition-colors">{concept}</h4>
              </motion.div>
            ))}
          </div>

          {/* Featured Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-t-full overflow-hidden shadow-2xl border-4 border-gold/20"
          >
            <img 
              src="/images/haldi-setup.png" 
              alt="Haldi Decoration Concept" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-10 left-10 right-10 text-center">
              <h3 className="text-3xl font-serif font-bold text-gold mb-2 drop-shadow-md">Floating Marigold</h3>
              <p className="text-pearl font-light drop-shadow-md">Our signature waterside haldi experience</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HaldiConcepts;
