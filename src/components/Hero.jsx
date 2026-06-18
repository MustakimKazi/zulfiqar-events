import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaArrowRight, FaPlay, FaChevronDown } from 'react-icons/fa';
import MagneticButton from './MagneticButton';
import FloatingOrbs from './FloatingOrbs';

const slides = [
  { image: '/images/wedding.png', label: 'Weddings' },
  { image: '/images/haldi-setup.png', label: 'Haldi' },
  { image: '/images/birthday.png', label: 'Birthdays' },
  { image: '/images/mehndi.png', label: 'Mehndi' },
  { image: '/images/reception.png', label: 'Receptions' },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const parallaxRef = useRef(null);
  const targetCount = 500;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (count < targetCount) {
      const timer = setTimeout(() => {
        setCount(prev => Math.min(prev + Math.ceil(targetCount / 40), targetCount));
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [count]);

  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-neutral-950">
      {/* Background Slides with Parallax */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          ref={parallaxRef}
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `scale(1.05) translate(${mousePos.x * -8}px, ${mousePos.y * -8}px)`,
              transition: 'transform 0.3s ease-out',
              height: '110%',
              width: '110%',
              margin: '-5% 0 0 -5%',
            }}
          />
        </div>
      ))}

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/30 via-transparent to-neutral-950/60 z-10" />

      {/* Floating Orbs */}
      <FloatingOrbs />

      {/* Content */}
      <div className="container-luxury relative z-20 py-24 md:py-32 lg:py-0 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold font-medium text-sm uppercase tracking-[0.2em]">Nagpur's Most Trusted Event Designers</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-[1.05] mb-6 text-balance"
          >
            Not Just Events.
            <br />
            <span className="text-gradient-gold">Experiences.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/70 max-w-xl mb-10 font-light leading-relaxed"
          >
            Premium celebration crafting for those who refuse ordinary.
            Weddings, Haldi, Mehndi, Receptions, Birthdays & Corporate Events.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <MagneticButton href="#contact" className="group inline-flex items-center justify-center gap-2 px-8 py-4 gradient-brand text-white font-semibold rounded-full hover:shadow-luxury transition-all duration-300 transform hover:scale-105">
              Book Consultation
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
            </MagneticButton>
            <MagneticButton href="#gallery" className="group inline-flex items-center justify-center gap-2 px-8 py-4 glass-dark-premium text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 border border-white/10">
              <FaPlay size={10} />
              Explore Gallery
            </MagneticButton>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-1 text-gold">
              {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
            </div>
            <span className="text-white/80 text-sm font-medium">
              Trusted by <strong className="text-white">{count}+</strong> Happy Families
            </span>
            <div className="h-4 w-px bg-white/20 hidden sm:block" />
            <span className="text-white/60 text-sm">Since 2019 · Nagpur</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Slide Indicators */}
      <div className="absolute bottom-28 md:bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? 'w-10 h-2 bg-gold shadow-gold'
                : 'w-2 h-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={slide.label}
            title={slide.label}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <FaChevronDown size={10} />
        </motion.div>
      </motion.div>

      {/* Live Purchase Notification */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="absolute bottom-8 left-5 z-20 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-dark-premium rounded-2xl px-5 py-3 flex items-center gap-3 shadow-luxury"
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-white/90 text-sm">
            <strong className="text-white">Rahul</strong> from Nagpur booked a Wedding Package
          </span>
          <span className="text-white/50 text-xs">2 min ago</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
