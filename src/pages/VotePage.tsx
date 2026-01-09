import React, { useState } from 'react';
import { useVoting } from '../context/VotingContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { CheckCircle, Clock, Vote, Users, BarChart3 } from 'lucide-react';

const VotePage = () => {
  const { state, vote } = useVoting();
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(state.hasUserVoted);

  const {
    projects,
    isVotingActive,
    votingTimeLeft,
    totalVotes
  } = state;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVote = async () => {
    if (selectedProject) {
      const success = await vote(selectedProject);
      if (success) {
        setHasVoted(true);
      }
    }
  };

  const getVotePercentage = (votes: number) => {
    return totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : '0.0';
  };

  // If user has already voted
  if (hasVoted) {
    return (
      <div className="min-h-screen bg-gradient-primary p-4 flex items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <div className="mb-6">
            <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-foreground mb-2">
              ¡Gracias por Votar!
            </h1>
            <p className="text-muted-foreground">
              Tu voto ha sido registrado. Solo puedes votar una vez por dispositivo.
            </p>
          </div>

          {isVotingActive && (
            <div className="mb-6 p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-center space-x-2 text-primary mb-2">
                <Clock className="w-5 h-5" />
                <span className="font-medium">Tiempo Restante</span>
              </div>
              <div className="text-2xl font-bold text-primary">
                {formatTime(votingTimeLeft)}
              </div>
            </div>
          )}

          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center justify-between">
              <span>Total de Votos:</span>
              <span className="font-semibold">{totalVotes}</span>
            </div>
            <p>Los resultados se anunciarán cuando termine la votación.</p>
          </div>
        </Card>
      </div>
    );
  }

  // If voting is not active
  if (!isVotingActive) {
    return (
      <div className="min-h-screen bg-gradient-primary p-4 flex items-center justify-center">
        <Card className="w-full max-w-md p-8 text-center">
          <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Votación No Activa
          </h1>
          <p className="text-muted-foreground mb-6">
            Por favor espera a que el presentador inicie la sesión de votación.
          </p>
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">
              ¡Podrás votar cuando comience la sesión!
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Elige Tu Proyecto
          </h1>
          <p className="text-white/80 mb-4">
            ¡Vota por el proyecto que nuestro equipo debería construir próximamente!
          </p>
          
          {/* Timer and stats */}
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-white">
              <Clock className="w-5 h-5 mx-auto mb-1" />
              <div className="text-sm font-medium">Tiempo Restante</div>
              <div className="text-lg font-bold">{formatTime(votingTimeLeft)}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-white">
              <Users className="w-5 h-5 mx-auto mb-1" />
              <div className="text-sm font-medium">Total de Votos</div>
              <div className="text-lg font-bold">{totalVotes}</div>
            </div>
          </div>
        </div>

        {/* Project options */}
        <div className="space-y-4 mb-8">
          {projects.map((project, index) => {
            const isSelected = selectedProject === project.id;
            const percentage = getVotePercentage(project.votes);
            
            return (
              <Card 
                key={project.id}
                className={`p-6 cursor-pointer transition-all duration-300 touch-friendly animate-slide-up ${
                  isSelected 
                    ? 'ring-2 ring-primary bg-primary/5 glow-primary' 
                    : 'hover:shadow-custom-md hover:scale-102'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedProject(project.id)}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mt-1 transition-colors ${
                    isSelected 
                      ? 'border-primary bg-primary' 
                      : 'border-muted-foreground'
                  }`}>
                    {isSelected && (
                      <CheckCircle className="w-4 h-4 text-white m-0.5" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Show current votes if any */}
                    {project.votes > 0 && (
                      <div className="mt-3 flex items-center space-x-2 text-sm text-muted-foreground">
                        <BarChart3 className="w-4 h-4" />
                        <span>{project.votes} votos ({percentage}%)</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Vote button */}
        <div className="text-center">
          <Button
            onClick={handleVote}
            disabled={!selectedProject}
            size="lg"
            className="w-full max-w-sm bg-gradient-success hover:scale-105 transition-transform text-xl py-6 touch-friendly"
          >
            <Vote className="w-6 h-6 mr-2" />
            Emite Tu Voto
          </Button>
          
          {!selectedProject && (
            <p className="text-white/60 text-sm mt-2">
              Por favor selecciona un proyecto para votar
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VotePage;