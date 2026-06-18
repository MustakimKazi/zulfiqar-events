import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import PopularPackages from './components/PopularPackages';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import BookingProcess from './components/BookingProcess';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';
import SplashScreen from './components/SplashScreen';

function App() {
  const [splashDone, setSplashDone] = useState(false);
  const handleSplashFinish = useCallback(() => setSplashDone(true), []);

  return (
    <>
      <AnimatePresence mode="wait">
        {!splashDone ? (
          <SplashScreen key="splash" onFinish={handleSplashFinish} />
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="min-h-screen bg-neutral-50 font-sans antialiased"
          >
            <Navbar />
            <main>
              <Hero />
              <Categories />
              <PopularPackages />
              <WhyChooseUs />
              <Gallery />
              <About />
              <Testimonials />
              <BookingProcess />
              <Contact />
            </main>
            <Footer />
            <FloatingElements />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
