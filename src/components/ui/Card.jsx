import React from 'react';

const Card = ({ children, className = '', gradient = false, glow = false }) => {
    const baseClasses = gradient
        ? 'glass-card rounded-2xl p-6 animate-scale-in'
        : 'bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-xl shadow-black/5 dark:shadow-black/20 p-6 animate-scale-in';

    const glowClass = glow ? 'hover:shadow-2xl hover:shadow-blue-500/20 dark:hover:shadow-blue-500/30' : '';

    return (
        <div className={`${baseClasses} ${glowClass} ${className} transition-all duration-300 hover:scale-[1.02]`}>
            {children}
        </div>
    );
};

export default Card;
