import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setVisible(v > 0.02 && v < 0.98);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none"
    >
      <motion.div
        className="h-full origin-left"
        style={{
          scaleX: scaleY,
          background: 'linear-gradient(90deg, #C5A55A, #E8CC6E, #C5A55A)',
        }}
      />
    </motion.div>
  );
};

export default ScrollProgressBar;
