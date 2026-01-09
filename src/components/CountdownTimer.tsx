import React from 'react';

interface CountdownTimerProps {
  timeLeft: number;
  isActive: boolean;
  title: string;
  className?: string;
}

const CountdownTimer = ({ timeLeft, isActive, title, className = "" }: CountdownTimerProps) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = (totalDuration: number) => {
    return ((totalDuration - timeLeft) / totalDuration) * 100;
  };

  // Determine if this is voting (5 min) or development (45 min) timer
  const totalDuration = timeLeft > 600 ? 45 * 60 : 5 * 60;
  const progressPercentage = getProgressPercentage(totalDuration);
  
  const isWarning = timeLeft <= 60;
  const isCritical = timeLeft <= 10;

  return (
    <div className={`text-center ${className}`}>
      <h3 className="text-lg font-semibold text-muted-foreground mb-2">{title}</h3>
      <div 
        className={`text-6xl md:text-8xl font-bold mb-4 transition-colors duration-300 ${
          isCritical 
            ? 'text-destructive animate-pulse' 
            : isWarning 
            ? 'text-amber-500' 
            : 'text-primary'
        }`}
      >
        {formatTime(timeLeft)}
      </div>
      
      {/* Progress bar */}
      <div className="w-full max-w-md mx-auto bg-muted rounded-full h-3 overflow-hidden">
        <div 
          className={`h-full progress-bar rounded-full transition-all duration-1000 ${
            isCritical 
              ? 'bg-destructive' 
              : isWarning 
              ? 'bg-amber-500' 
              : 'bg-gradient-primary'
          }`}
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      
      <div className="mt-2 text-sm text-muted-foreground">
        {isActive ? 'Time remaining' : 'Timer stopped'}
      </div>
    </div>
  );
};

export default CountdownTimer;