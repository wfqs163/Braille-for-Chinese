import React from 'react';

interface BrailleCellProps {
  dots: number[]; // Array of active dot indices (1-6)
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  activeColor?: string;
}

const BrailleCell: React.FC<BrailleCellProps> = ({ 
  dots, 
  size = 'md', 
  color = 'bg-pink-100', 
  activeColor = 'bg-gray-800' 
}) => {
  const dotMap = [1, 2, 3, 4, 5, 6];
  
  // Scale classes
  const containerSize = size === 'sm' ? 'w-8 h-12 gap-1' : size === 'lg' ? 'w-16 h-24 gap-2' : 'w-10 h-14 gap-1.5';
  const dotSize = size === 'sm' ? 'w-2.5 h-2.5' : size === 'lg' ? 'w-5 h-5' : 'w-3 h-3';

  // Standard Braille layout: 2 columns, 3 rows
  // Col 1: 1, 2, 3
  // Col 2: 4, 5, 6
  
  return (
    <div className={`grid grid-cols-2 grid-rows-3 ${containerSize} p-1 bg-white rounded-lg border-2 border-gray-200 shadow-sm`}>
      {dotMap.map((dotIndex) => {
        const isActive = dots.includes(dotIndex);
        return (
          <div
            key={dotIndex}
            className={`${dotSize} rounded-full mx-auto my-auto transition-colors duration-300 ${
              isActive ? activeColor : 'bg-gray-100 ring-1 ring-gray-200'
            }`}
          />
        );
      })}
    </div>
  );
};

export default BrailleCell;