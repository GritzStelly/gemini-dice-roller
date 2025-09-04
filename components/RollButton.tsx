
import React from 'react';

interface RollButtonProps {
    onClick: () => void;
    isRolling: boolean;
    disabled: boolean;
}

export const RollButton: React.FC<RollButtonProps> = ({ onClick, isRolling, disabled }) => {
    return (
        <button
            onClick={onClick}
            disabled={isRolling || disabled}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 text-xl font-bold font-display text-white bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105 disabled:from-slate-600 disabled:to-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:scale-100"
        >
            {isRolling ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Rolling...
                </>
            ) : (
                'Roll the Dice!'
            )}
        </button>
    );
};
