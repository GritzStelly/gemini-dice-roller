
import React from 'react';
import type { AllRollResults, DieType } from '../types';

interface ResultsDisplayProps {
    results: AllRollResults;
}

const RollPill: React.FC<{ roll: number; sides: number }> = ({ roll, sides }) => {
    const isCrit = roll === sides;
    const isMin = roll === 1;

    const baseClasses = 'px-2 py-0.5 rounded-full font-semibold text-sm transition-transform duration-200 hover:scale-110';
    let colorClasses = 'bg-slate-600 text-slate-200';
    if (isCrit) {
        colorClasses = 'bg-green-500 text-white shadow-lg shadow-green-500/50';
    } else if (isMin) {
        colorClasses = 'bg-red-500 text-white shadow-lg shadow-red-500/50';
    }

    return <span className={`${baseClasses} ${colorClasses}`}>{roll}</span>;
};


export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
    return (
        <div className="mt-8 animate-fadeIn">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-2xl border border-slate-700">
                <div className="text-center mb-6">
                    <h2 className="text-lg font-semibold text-slate-400">Total Result</h2>
                    <p className="text-7xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500 animate-roll">
                        {results.total}
                    </p>
                </div>
                
                {Object.keys(results.breakdown).length > 0 && (
                    <div>
                        <h3 className="text-center text-md font-semibold text-slate-400 mb-4 border-b-2 border-slate-700 pb-2">
                            Breakdown
                        </h3>
                        <div className="space-y-3">
                            {Object.entries(results.breakdown).map(([die, rolls]) => {
                                const sides = parseInt((die as DieType).substring(1));
                                return (
                                <div key={die} className="flex items-center justify-between p-2 bg-slate-700/50 rounded-md">
                                    <span className="font-bold font-display text-lg text-cyan-300">{die.toUpperCase()}:</span>
                                    <div className="flex flex-wrap gap-2 justify-end">
                                        {/* Fix: Check if 'rolls' is an array before calling .map() since it can be undefined. */}
                                        {Array.isArray(rolls) && rolls.map((roll, index) => (
                                            <RollPill key={index} roll={roll} sides={sides} />
                                        ))}
                                    </div>
                                </div>
                            )})}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
