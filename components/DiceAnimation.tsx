import React from 'react';

interface DiceAnimationProps {
  totalDice: number;
}

export const DiceAnimation: React.FC<DiceAnimationProps> = ({ totalDice }) => {
  // Clamp the number of dice to a reasonable number to avoid performance issues
  const numDiceToRender = Math.min(totalDice, 50);
  const dice = Array.from({ length: numDiceToRender });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-50" aria-hidden="true">
      {dice.map((_, index) => {
        const style = {
          left: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 0.8 + 0.6}s`, // 0.6s to 1.4s
          animationDelay: `${Math.random() * 0.5}s`,
        };
        return (
          <span
            key={index}
            className="absolute top-0 text-4xl animate-dice-fall"
            style={style}
          >
            🎲
          </span>
        );
      })}
    </div>
  );
};
