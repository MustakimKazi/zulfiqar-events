import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const MagneticButton = ({ children, href, className = '', onClick, as = 'a', ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const handleLeave = () => setPosition({ x: 0, y: 0 });

  const motionProps = {
    ref,
    onMouseMove: handleMouse,
    onMouseLeave: handleLeave,
    animate: { x: position.x, y: position.y },
    transition: { type: 'spring', stiffness: 150, damping: 15, mass: 0.1 },
    className,
    ...props,
  };

  if (as === 'button') {
    return (
      <motion.button onClick={onClick} {...motionProps}>
        {children}
      </motion.button>
    );
  }

  return (
    <motion.a href={href} {...motionProps}>
      {children}
    </motion.a>
  );
};

export default MagneticButton;
