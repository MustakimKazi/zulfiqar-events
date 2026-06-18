import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const team = [
  {
    name: 'Mustakim Taj',
    role: 'Founder & Creative Director',
    phone: '9373209203',
    desc: 'Responsible for event concepts, design planning and client consultations.',
    image: '/images/hero-bg.png' // Using generic background for silhouette effect
  },
  {
    name: 'Rehan Taj',
    role: 'Co-Founder & Operations Head',
    phone: '9405958551',
    desc: 'Responsible for execution, logistics and event management.',
    image: '/images/haldi-setup.png' // Using generic background
  }
];

const Team = () => {
  return (
    <section id="team" className="py-24 bg-beige text-matte relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-matte mb-4"
          >
            Meet Our <span className="text-gold">Leaders</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-24 h-1 bg-gold mx-auto"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 shadow-xl border-t-4 border-gold relative overflow-hidden group"
            >
              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full z-0 transform group-hover:scale-110 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-bold text-matte mb-1">{member.name}</h3>
                <p className="text-gold font-medium uppercase tracking-wider text-sm mb-6">{member.role}</p>
                <p className="text-matte/70 mb-8 font-light italic leading-relaxed">"{member.desc}"</p>
                
                <div className="flex items-center space-x-4 border-t border-matte/10 pt-6">
                  <a href={`tel:+91${member.phone}`} className="flex items-center justify-center w-10 h-10 rounded-full bg-matte text-gold hover:bg-gold hover:text-matte transition-colors">
                    <FaPhoneAlt />
                  </a>
                  <a href={`https://wa.me/91${member.phone}`} target="_blank" rel="noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white hover:bg-green-600 transition-colors">
                    <FaWhatsapp className="text-xl" />
                  </a>
                  <span className="font-medium text-lg tracking-wide">+91 {member.phone}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;
