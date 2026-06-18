import { FaFacebookF, FaInstagram, FaYoutube, FaPinterestP, FaHeart } from 'react-icons/fa';
import AnimatedLogo from './AnimatedLogo';

const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-white relative overflow-hidden">
      {/* Top CTA Bar */}
      <div className="gradient-brand py-10">
        <div className="container-luxury text-center">
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">Ready to Create Something Extraordinary?</h3>
          <p className="text-white/80 mb-6 text-sm md:text-base">Book your free consultation today and let's bring your vision to life.</p>
          <a href="#contact" className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-brand font-bold rounded-full hover:bg-neutral-100 hover:shadow-luxury transition-all transform hover:scale-105">
            Start Planning →
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <AnimatedLogo variant="footer" />
            <p className="text-neutral-500 text-sm mb-6 leading-relaxed">
              Crafting extraordinary celebrations with premium quality, creative designs, and flawless execution since 2019.
            </p>
            <div className="flex gap-2">
              {[FaFacebookF, FaInstagram, FaYoutube, FaPinterestP].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:bg-brand hover:border-brand hover:text-white transition-all duration-300">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Gallery', 'About', 'Reviews', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-neutral-500 hover:text-brand hover:pl-1 transition-all duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Services</h4>
            <ul className="space-y-3">
              {['Wedding Decoration', 'Haldi Setup', 'Mehndi Design', 'Reception Decor', 'Birthday Party', 'Corporate Events'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-neutral-500 hover:text-brand hover:pl-1 transition-all duration-200">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-neutral-500">
              <li>Mustakim: +91 93732 09203</li>
              <li>Rehan: +91 94059 58551</li>
              <li>Nagpur, Maharashtra, India</li>
              <li className="pt-2">
                <span className="text-xs uppercase tracking-wider text-neutral-600">Available</span>
                <br />
                <span className="text-neutral-400">24/7 for bookings</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-neutral-600">
            &copy; {new Date().getFullYear()} Zulfiqar Events. All Rights Reserved.
          </p>
          <p className="text-xs text-neutral-600 flex items-center gap-1">
            Made with <FaHeart className="text-brand" size={10} /> in Nagpur
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
