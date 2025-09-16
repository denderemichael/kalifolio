import { useEffect, useState } from "react";

interface MatrixColumn {
  id: number;
  x: number;
  speed: number;
  characters: string[];
  opacity: number;
}

const MatrixRain = () => {
  const [columns, setColumns] = useState<MatrixColumn[]>([]);

  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*(){}[]|;:,.<>?";
    const columnCount = Math.floor(window.innerWidth / 20);
    
    const initialColumns: MatrixColumn[] = Array.from({ length: columnCount }, (_, i) => ({
      id: i,
      x: i * 20,
      speed: Math.random() * 3 + 1,
      characters: Array.from({ length: Math.floor(Math.random() * 10) + 5 }, () => 
        chars[Math.floor(Math.random() * chars.length)]
      ),
      opacity: Math.random() * 0.8 + 0.2,
    }));
    
    setColumns(initialColumns);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {columns.map((column) => (
        <div
          key={column.id}
          className="absolute top-0 font-mono text-sm animate-matrix-rain"
          style={{
            left: column.x,
            animationDuration: `${10 / column.speed}s`,
            animationDelay: `${Math.random() * 5}s`,
            opacity: column.opacity * 0.6,
          }}
        >
          {column.characters.map((char, index) => (
            <div
              key={index}
              className={`block leading-4 ${
                index === 0 ? 'text-primary' : 
                index < 3 ? 'text-matrix-2' : 'text-matrix-1'
              }`}
            >
              {char}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MatrixRain;