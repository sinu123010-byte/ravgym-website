import {ReactNode} from 'react';
import {motion} from 'motion/react';

interface RevealSectionProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function RevealSection({
  children,
  delay = 0,
  className = '',
}: RevealSectionProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.08}}
      transition={{duration: 0.45, delay, ease: 'easeOut'}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
