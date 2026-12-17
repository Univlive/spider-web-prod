import {
  useRef,
  useCallback,
  type ReactNode,
  type Ref,
  type MouseEvent,
  type MouseEventHandler,
} from "react";
import { motion, useMotionValue, useSpring, type MotionStyle } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  strength = 0.3,
  type = "button",
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 20, mass: 0.4 });

  const motionStyle: MotionStyle = { x: sx, y: sy };

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (disabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((e.clientX - rect.left - rect.width / 2) * strength);
      y.set((e.clientY - rect.top - rect.height / 2) * strength);
    },
    [x, y, strength, disabled]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  if (href) {
    return (
      <motion.a
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        style={motionStyle}
        onMouseMove={handleMouseMove as MouseEventHandler<HTMLAnchorElement>}
        onMouseLeave={handleMouseLeave}
        className={className}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.96 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={motionStyle}
      onMouseMove={handleMouseMove as MouseEventHandler<HTMLButtonElement>}
      onMouseLeave={handleMouseLeave}
      className={className}
      aria-label={ariaLabel}
      whileTap={disabled ? undefined : { scale: 0.96 }}
    >
      {children}
    </motion.button>
  );
}
