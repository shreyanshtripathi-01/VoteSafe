import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useGesture } from 'react-use-gesture';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    tiltStrength?: number;
}

const TiltCard: React.FC<TiltCardProps> = ({ 
    children, 
    className = "", 
    tiltStrength = 15 
}) => {
    const ref = useRef<HTMLDivElement>(null);
    
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);
    
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [tiltStrength, -tiltStrength]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-tiltStrength, tiltStrength]);

    const bind = useGesture({
        onMove: ({ xy }) => {
            if (!ref.current) return;
            
            const rect = ref.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            x.set((xy[0] - centerX) / rect.width);
            y.set((xy[1] - centerY) / rect.height);
        },
        onHover: ({ hovering }) => {
            if (!hovering) {
                x.set(0);
                y.set(0);
            }
        }
    });

    return (
        <motion.div
            ref={ref}
            {...bind()}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`transform-gpu ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default TiltCard;
