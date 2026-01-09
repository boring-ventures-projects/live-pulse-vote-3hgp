import React from 'react';
import { useVoting } from '../context/VotingContext';
import { Trophy, Users, BarChart3 } from 'lucide-react';
import { Card } from './ui/card';

interface VotingResultsProps {
  showWinner?: boolean;
}

const VotingResults = ({ showWinner = false }: VotingResultsProps) => {
  const { state } = useVoting();
  const { projects, totalVotes, winner } = state;

  const getVotePercentage = (votes: number) => {
    return totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : '0.0';
  };

  const getProgressWidth = (votes: number) => {
    return totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
  };

  return (
    <div className="space-y-6">
      {/* Stats header */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-primary mb-2">
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">Total de Votos</span>
          </div>
          <div className="text-2xl font-bold">{totalVotes}</div>
        </Card>
        
        <Card className="p-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-secondary mb-2">
            <BarChart3 className="w-5 h-5" />
            <span className="text-sm font-medium">Proyectos</span>
          </div>
          <div className="text-2xl font-bold">{projects.length}</div>
        </Card>

        {showWinner && winner && (
          <Card className="p-4 text-center col-span-2 md:col-span-1 bg-gradient-success text-white">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Trophy className="w-5 h-5" />
              <span className="text-sm font-medium">Ganador</span>
            </div>
            <div className="text-lg font-bold truncate">{winner.title}</div>
          </Card>
        )}
      </div>

      {/* Voting results */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
          <BarChart3 className="w-5 h-5" />
          <span>Resultados en Vivo</span>
        </h3>
        
        {projects.map((project, index) => {
          const percentage = getVotePercentage(project.votes);
          const progressWidth = getProgressWidth(project.votes);
          const isWinner = showWinner && winner && project.id === winner.id;
          
          return (
            <Card 
              key={project.id} 
              className={`p-6 transition-all duration-500 animate-slide-up ${
                isWinner 
                  ? 'bg-gradient-success text-white glow-success animate-pulse-glow' 
                  : 'hover:shadow-custom-md'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {isWinner && <Trophy className="w-6 h-6 text-yellow-300" />}
                  <h4 className={`font-semibold text-lg ${isWinner ? 'text-white' : 'text-foreground'}`}>
                    {project.title}
                  </h4>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${isWinner ? 'text-white' : 'text-primary'}`}>
                    {project.votes}
                  </div>
                  <div className={`text-sm ${isWinner ? 'text-white/80' : 'text-muted-foreground'}`}>
                    {percentage}%
                  </div>
                </div>
              </div>
              
              <p className={`text-sm mb-4 ${isWinner ? 'text-white/90' : 'text-muted-foreground'}`}>
                {project.description}
              </p>
              
              {/* Progress bar */}
              <div className={`w-full rounded-full h-3 overflow-hidden ${isWinner ? 'bg-white/20' : 'bg-muted'}`}>
                <div 
                  className={`h-full progress-bar transition-all duration-1000 ${
                    isWinner 
                      ? 'bg-white/80' 
                      : 'bg-gradient-primary progress-bar-glow'
                  }`}
                  style={{ 
                    width: `${progressWidth}%`,
                    transitionDelay: `${index * 100}ms`
                  }}
                />
              </div>
            </Card>
          );
        })}
      </div>

      {showWinner && winner && (
        <div className="text-center py-8">
          <div className="animate-confetti text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-success mb-2">
            ¡Felicitaciones!
          </h2>
          <p className="text-xl text-muted-foreground">
            "{winner.title}" gana con {winner.votes} votos!
          </p>
        </div>
      )}
    </div>
  );
};

export default VotingResults;