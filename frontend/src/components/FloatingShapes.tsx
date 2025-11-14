import React from 'react';
import { motion } from 'framer-motion';

const FloatingShapes: React.FC = () => {
    const shapes = [
        { id: 1, size: 80, x: '8%', y: '20%', delay: 0 },
        { id: 2, size: 60, x: '85%', y: '15%', delay: 1 },
        { id: 3, size: 100, x: '12%', y: '75%', delay: 2 },
        { id: 4, size: 70, x: '88%', y: '65%', delay: 1.5 },
        { id: 5, size: 50, x: '50%', y: '10%', delay: 0.5 },
        { id: 6, size: 65, x: '92%', y: '85%', delay: 2.5 },
        { id: 7, size: 45, x: '25%', y: '50%', delay: 3 },
        { id: 8, size: 55, x: '75%', y: '30%', delay: 1.8 },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
            {/* Animated gradient mesh backgrounds */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-blue-50/30 to-purple-100/20 animate-pulse" 
                 style={{ animationDuration: '4s' }} />
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-200/30 to-transparent" 
                 style={{ 
                   background: 'linear-gradient(45deg, transparent 0%, rgba(59, 130, 246, 0.15) 25%, rgba(147, 197, 253, 0.2) 50%, rgba(59, 130, 246, 0.15) 75%, transparent 100%)',
                   animation: 'gradientFlow 8s ease-in-out infinite'
                 }} />
            
            {/* Floating geometric shapes */}
            {shapes.map((shape) => (
                <motion.div
                    key={shape.id}
                    className="absolute rounded-full bg-gradient-to-br from-blue-200/50 to-blue-300/30 backdrop-blur-sm border border-blue-200/20"
                    style={{
                        width: shape.size,
                        height: shape.size,
                        left: shape.x,
                        top: shape.y,
                    }}
                    animate={{
                        y: [0, -25, 0],
                        x: [0, 15, 0],
                        rotate: [0, 180, 360],
                        scale: [1, 1.15, 1],
                    }}
                    transition={{
                        duration: 10 + shape.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: shape.delay,
                    }}
                />
            ))}
            
            {/* Additional flowing gradient overlay */}
            <div className="absolute inset-0 opacity-60" 
                 style={{
                   background: 'radial-gradient(ellipse at top left, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(147, 197, 253, 0.15) 0%, transparent 50%)',
                   animation: 'float 6s ease-in-out infinite'
                 }} />
        </div>
    );
};

export default FloatingShapes;
