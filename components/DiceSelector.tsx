
import React from 'react';
import type { DieType } from '../types';

interface DiceSelectorProps {
    die: DieType;
    count: number;
    onCountChange: (die: DieType, newCount: number) => void;
}

export const DiceSelector: React.FC<DiceSelectorProps> = ({ die, count, onCountChange }) => {
    // Stop propagation on decrement to prevent incrementing when decrementing
    const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        onCountChange(die, count - 1);
    }
    const handleIncrement = () => onCountChange(die, count + 1);

    const isActive = count > 0;

    const containerClasses = [
        "relative flex flex-col items-center justify-center p-3 h-24",
        "rounded-lg border transition-all duration-300 cursor-pointer",
        "focus:outline-none focus:ring-2 focus:ring-cyan-500",
        isActive
            ? "bg-slate-700 border-cyan-500 shadow-md shadow-cyan-500/20" // Active state
            : "bg-slate-800 border-slate-700 opacity-80 hover:opacity-100 hover:border-slate-500" // Inactive state
    ].join(' ');

    const dieNameClasses = [
        "font-display text-2xl font-bold select-none transition-colors",
        isActive ? "text-cyan-400" : "text-slate-300"
    ].join(' ');

    return (
        <div 
            className={containerClasses}
            onClick={handleIncrement}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleIncrement()}}
            aria-label={`Increase ${die} count. Current count: ${count}`}
        >
            <span className={dieNameClasses}>{die.toUpperCase()}</span>
            
            {/* Decrement button - appears when count > 0 */}
            {isActive && (
                 <button
                    onClick={handleDecrement}
                    className="absolute -top-2 -right-2 w-7 h-7 flex items-center justify-center bg-violet-600 rounded-full text-lg font-bold text-white hover:bg-violet-500 transition-colors duration-200 z-10 shadow-lg"
                    aria-label={`Decrease ${die} count`}
                >
                    -
                </button>
            )}

            {/* New counter - appears when count > 1 */}
            {count > 1 && (
                 <div
                    className="absolute -bottom-2 -right-2 w-7 h-7 flex items-center justify-center bg-cyan-500 rounded-full text-sm font-bold text-slate-900 z-10 shadow-lg"
                    aria-label={`Current count: ${count}`}
                >
                    {count}
                </div>
            )}
        </div>
    );
};
