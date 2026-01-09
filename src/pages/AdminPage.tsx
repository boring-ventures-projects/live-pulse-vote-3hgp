import React from 'react';
import { useVoting } from '../context/VotingContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import QRCodeDisplay from '../components/QRCodeDisplay';
import CountdownTimer from '../components/CountdownTimer';
import VotingResults from '../components/VotingResults';
import { 
  Play, 
  Square, 
  RotateCcw, 
  Code, 
  Settings,
  Users,
  Timer,
  Award
} from 'lucide-react';

const AdminPage = () => {
  const { 
    state, 
    startVoting, 
    endVoting, 
    resetVoting, 
    startDevelopment,
    toggleDemo 
  } = useVoting();

  const {
    isVotingActive,
    votingTimeLeft,
    totalVotes,
    winner,
    isDemoMode,
    isDevelopmentMode,
    developmentTimeLeft
  } = state;

  const currentUrl = window.location.origin + '/vote';

  return (
    <div className="min-h-screen bg-gradient-primary p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Sistema de Votación en Vivo
          </h1>
          <p className="text-xl text-white/80">
            Conferencia de Tecnología - Selección de Proyectos
          </p>
        </div>

        {/* Development Mode Timer */}
        {isDevelopmentMode && (
          <Card className="p-6 mb-8 bg-gradient-success text-white">
            <CountdownTimer
              timeLeft={developmentTimeLeft}
              isActive={isDevelopmentMode}
              title="Tiempo de Desarrollo"
              className="text-white"
            />
          </Card>
        )}

        {/* Control Panel */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {!isVotingActive && !winner && (
              <Button 
                onClick={startVoting}
                size="lg"
                className="bg-gradient-primary hover:scale-105 transition-transform text-lg px-8 py-6"
              >
                <Play className="w-6 h-6 mr-2" />
                Iniciar Votación
              </Button>
            )}

            {isVotingActive && (
              <Button 
                onClick={endVoting}
                variant="destructive"
                size="lg"
                className="text-lg px-8 py-6"
              >
                <Square className="w-6 h-6 mr-2" />
                Terminar Votación
              </Button>
            )}

            {winner && !isDevelopmentMode && (
              <Button 
                onClick={startDevelopment}
                size="lg"
                className="bg-gradient-success hover:scale-105 transition-transform text-lg px-8 py-6"
              >
                <Code className="w-6 h-6 mr-2" />
                Iniciar Desarrollo
              </Button>
            )}

            <Button 
              onClick={resetVoting}
              variant="outline"
              size="lg"
              className="text-lg px-6 py-6"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reiniciar
            </Button>

            <Button 
              onClick={toggleDemo}
              variant={isDemoMode ? "destructive" : "secondary"}
              size="lg"
              className="text-lg px-6 py-6"
            >
              <Settings className="w-5 h-5 mr-2" />
              {isDemoMode ? 'Detener Demo' : 'Modo Demo'}
            </Button>
          </div>

          {/* Status indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className={`p-3 rounded-lg ${isVotingActive ? 'bg-success/10 text-success' : 'bg-muted'}`}>
              <Timer className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm font-medium">
                {isVotingActive ? 'Activa' : 'Detenida'}
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-primary/10 text-primary">
              <Users className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm font-medium">
                {totalVotes} Votos
              </div>
            </div>

            <div className={`p-3 rounded-lg ${isDemoMode ? 'bg-secondary/10 text-secondary' : 'bg-muted'}`}>
              <Settings className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm font-medium">
                {isDemoMode ? 'Demo Activado' : 'Demo Desactivado'}
              </div>
            </div>

            <div className={`p-3 rounded-lg ${winner ? 'bg-success/10 text-success' : 'bg-muted'}`}>
              <Award className="w-6 h-6 mx-auto mb-1" />
              <div className="text-sm font-medium">
                {winner ? '¡Ganador!' : 'Sin Ganador'}
              </div>
            </div>
          </div>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: QR Code and Timer */}
          <div className="space-y-6">
            {isVotingActive && (
              <Card className="p-6 text-center">
                <CountdownTimer
                  timeLeft={votingTimeLeft}
                  isActive={isVotingActive}
                  title="Tiempo de Votación Restante"
                />
              </Card>
            )}

            {(isVotingActive || totalVotes === 0) && (
              <Card className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-4">Escanea para Votar</h3>
                <QRCodeDisplay url={currentUrl} />
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    URL de Votación: <span className="font-mono">{currentUrl}</span>
                  </p>
                </div>
              </Card>
            )}
          </div>

          {/* Right Column: Results */}
          <div>
            <Card className="p-6">
              <VotingResults showWinner={!isVotingActive && winner !== null} />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;