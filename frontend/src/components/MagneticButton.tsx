import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useGesture } from 'react-use-gesture';

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    magnetStrength?: number;
    disabled?: boolean;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({ 
    children, 
    className = "", 
    onClick,
    magnetStrength = 0.3,
    disabled = false
}) => {
    const ref = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const bind = useGesture({
        onMove: ({ xy }) => {
            if (!ref.current || !isHovered || disabled) return;
            
            const rect = ref.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const deltaX = (xy[0] - centerX) * magnetStrength;
            const deltaY = (xy[1] - centerY) * magnetStrength;
            
            setPosition({ x: deltaX, y: deltaY });
        },
        onHover: ({ hovering }) => {
            !disabled && setIsHovered(hovering);
            if (!hovering) {
                setIsHovered(false);
                setPosition({ x: 0, y: 0 });
            }
        }
    });

    const handleClick = () => {
        // Ripple effect
        if (ref.current) {
            const ripple = document.createElement('span');
            ripple.className = 'absolute inset-0 bg-white/30 rounded-full animate-ping';
            ref.current.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }
        onClick?.();
    };

    return (
        <motion.button
            ref={ref}
            {...bind()}
            onClick={disabled ? undefined : handleClick}
            animate={{ x: position.x, y: position.y }}
            whileHover={disabled ? {} : { scale: 1.05 }}
            whileTap={disabled ? {} : { scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`relative overflow-hidden transform-gpu ${className}`}
            disabled={disabled}
        >
            {children}
        </motion.button>
    );
};

export default MagneticButton;
