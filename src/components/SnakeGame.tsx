import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const directionRef = useRef<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food is not on snake
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    onScoreChange(0);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (directionRef.current) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check walls
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      // Check self-collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        const newScore = score + 10;
        setScore(newScore);
        onScoreChange(newScore);
        if (newScore > highScore) setHighScore(newScore);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, isGameOver, isPaused, score, highScore, onScoreChange, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (directionRef.current !== 'DOWN') directionRef.current = 'UP'; break;
        case 'ArrowDown': if (directionRef.current !== 'UP') directionRef.current = 'DOWN'; break;
        case 'ArrowLeft': if (directionRef.current !== 'RIGHT') directionRef.current = 'LEFT'; break;
        case 'ArrowRight': if (directionRef.current !== 'LEFT') directionRef.current = 'RIGHT'; break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="mb-4 flex justify-between w-full max-w-sm px-4">
        <div className="text-[#00ffff] font-mono glitch" data-text="CONSUMPTION:">
          CONSUMPTION: <span className="text-white">[{score}]</span>
        </div>
        <div className="text-[#ff00ff] font-mono glitch" data-text="OPTIMAL_SEQ:">
          OPTIMAL_SEQ: <span className="text-white">[{highScore}]</span>
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-[#00ffff] shadow-[0_0_20px_#00ffff,0_0_40px_#ff00ff] overflow-hidden"
        style={{ width: 400, height: 400 }}
      >
        {/* Grid background */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 opacity-20 pointer-events-none">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-[#00ffff]" />
          ))}
        </div>

        {/* Snake body */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute rounded-none ${
              i === 0 ? 'bg-[#00ffff] shadow-[0_0_15px_#00ffff]' : 'bg-[#00ffff]/60'
            }`}
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(segment.x * 100) / GRID_SIZE}%`,
              top: `${(segment.y * 100) / GRID_SIZE}%`,
              boxShadow: i === 0 ? 'inset 0 0 5px white' : 'none'
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute bg-[#ff00ff] rounded-none shadow-[0_0_20px_#ff00ff]"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(food.x * 100) / GRID_SIZE}%`,
            top: `${(food.y * 100) / GRID_SIZE}%`,
          }}
        />

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-10 border-4 border-[#ff00ff]">
            {isGameOver ? (
              <>
                <h2 className="text-[#ff00ff] text-5xl font-black mb-8 glitch italic" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <button
                  onClick={resetGame}
                  className="px-10 py-3 bg-[#00ffff] text-black font-black uppercase tracking-[0.2em] hover:bg-[#ff00ff] hover:text-white transition-all transform hover:skew-x-12 shadow-[5px_5px_0_white]"
                >
                  REBOOT_SEQUENCE
                </button>
              </>
            ) : (
              <>
                <h2 className="text-[#00ffff] text-5xl font-black mb-8 glitch italic" data-text="LINK_SUSPENDED">LINK_SUSPENDED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-10 py-3 bg-[#ff00ff] text-white font-black uppercase tracking-[0.2em] hover:bg-[#00ffff] hover:text-black transition-all transform hover:-skew-x-12 shadow-[5px_5px_0_#00ffff]"
                >
                  RESUME_UPLINK
                </button>
                <p className="mt-8 text-gray-500 text-[10px] uppercase tracking-[0.5em] font-mono animate-pulse">VOID_KEY_TO_TOGGLE</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2 text-center text-[10px] text-[#00ffff]/50 font-mono tracking-[0.3em] uppercase">
        <div>{">> DIRECTIONAL_INPUT: ARROWS"}</div>
        <div>{">> TOGGLE_SUSPENSION: SPACE"}</div>
        <div>{">> OBJECTIVE: CONSUME_NODES"}</div>
      </div>
    </div>
  );
}
