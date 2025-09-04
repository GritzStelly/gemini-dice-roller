import React, { useState, useCallback, useMemo } from 'react';
import { DieIcon } from './components/DieIcon';
import { DiceSelector } from './components/DiceSelector';
import { RollButton } from './components/RollButton';
import { ResultsDisplay } from './components/ResultsDisplay';
import { DiceAnimation } from './components/DiceAnimation';
import { ALL_DICE, AllRollResults, DiceCounts, DieType } from './types';

const App: React.FC = () => {
    const initialCounts: DiceCounts = {
        d4: 0,
        d6: 0,
        d8: 0,
        d10: 0,
        d12: 0,
        d20: 0,
    };

    const [diceCounts, setDiceCounts] = useState<DiceCounts>(initialCounts);
    const [results, setResults] = useState<AllRollResults | null>(null);
    const [isRolling, setIsRolling] = useState(false);

    const handleCountChange = useCallback((die: DieType, newCount: number) => {
        setDiceCounts(prevCounts => ({
            ...prevCounts,
            [die]: Math.max(0, newCount),
        }));
    }, []);

    const handleRoll = useCallback(() => {
        setIsRolling(true);
        setResults(null);

        setTimeout(() => {
            const newResults: AllRollResults = {
                total: 0,
                breakdown: {},
            };

            let grandTotal = 0;

            for (const die of ALL_DICE) {
                const count = diceCounts[die];
                if (count > 0) {
                    const sides = parseInt(die.substring(1));
                    const rolls: number[] = [];
                    for (let i = 0; i < count; i++) {
                        const roll = Math.floor(Math.random() * sides) + 1;
                        rolls.push(roll);
                        grandTotal += roll;
                    }
                    newResults.breakdown[die] = rolls;
                }
            }

            newResults.total = grandTotal;
            setResults(newResults);
            setIsRolling(false);
        }, 1000);
    }, [diceCounts]);

    const handleClear = useCallback(() => {
        setDiceCounts(initialCounts);
        setResults(null);
    }, []);
    
    const totalDiceSelected = useMemo(() => {
        return Object.values(diceCounts).reduce((sum: number, count: number) => sum + count, 0);
    }, [diceCounts]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
            {isRolling && <DiceAnimation totalDice={totalDiceSelected} />}
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8 animate-fadeIn">
                    <div className="flex items-center justify-center gap-4">
                        <DieIcon className="w-12 h-12 text-cyan-400" />
                        <h1 className="text-4xl sm:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
                            Gemini Dice Roller
                        </h1>
                    </div>
                    <p className="mt-2 text-slate-400">Select your dice and let fate decide.</p>
                </header>
                
                <main>
                    <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-2xl border border-slate-700">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
                            {ALL_DICE.map((die) => (
                                <DiceSelector
                                    key={die}
                                    die={die}
                                    count={diceCounts[die]}
                                    onCountChange={handleCountChange}
                                />
                            ))}
                        </div>
                        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <RollButton
                                onClick={handleRoll}
                                isRolling={isRolling}
                                disabled={totalDiceSelected === 0}
                            />
                            <button 
                                onClick={handleClear}
                                disabled={totalDiceSelected === 0 && !results}
                                className="px-6 py-3 w-full sm:w-auto text-sm font-semibold text-slate-400 rounded-lg hover:bg-slate-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                                Clear
                            </button>
                        </div>
                    </div>

                    {results && <ResultsDisplay results={results} />}
                </main>
                 <footer className="text-center mt-12 text-slate-500 text-sm">
                    <p>Powered by Gemini. Built for your next adventure.</p>
                </footer>
            </div>
        </div>
    );
};

export default App;