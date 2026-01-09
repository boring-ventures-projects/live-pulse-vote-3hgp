import React from 'react';
import { useVoting } from '../context/VotingContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import VotingResults from '../components/VotingResults';
import CountdownTimer from '../components/CountdownTimer';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  Zap,
  TestTube
} from 'lucide-react';

const DemoPage = () => {
  const { 
    state, 
    startVoting, 
    endVoting, 
    resetVoting, 
    toggleDemo 
  } = useVoting();

  const {
    isVotingActive,
    votingTimeLeft,
    isDemoMode,
    totalVotes
  } = state;

  return (
    <div className="min-h-screen bg-gradient-secondary p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <TestTube className="w-8 h-8 text-white" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Modo Demo
            </h1>
          </div>
          <p className="text-xl text-white/80 mb-2">
            Prueba el sistema de votación con votos simulados
          </p>
          <p className="text-white/60">
            Perfecto para ensayos y pruebas antes del evento real
          </p>
        </div>

        {/* Control Panel */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
            {!isVotingActive ? (
              <Button 
                onClick={startVoting}
                size="lg"
                className="bg-gradient-primary hover:scale-105 transition-transform text-lg px-8 py-6"
              >
                <Play className="w-6 h-6 mr-2" />
                Iniciar Demo de Votación
              </Button>
            ) : (
              <Button 
                onClick={endVoting}
                variant="destructive"
                size="lg"
                className="text-lg px-8 py-6"
              >
                <Pause className="w-6 h-6 mr-2" />
                Detener Votación
              </Button>
            )}

            <Button 
              onClick={toggleDemo}
              variant={isDemoMode ? "destructive" : "secondary"}
              size="lg"
              className="text-lg px-6 py-6"
              disabled={!isVotingActive}
            >
              <Zap className="w-5 h-5 mr-2" />
              {isDemoMode ? 'Detener Auto-Votos' : 'Iniciar Auto-Votos'}
            </Button>

            <Button 
              onClick={resetVoting}
              variant="outline"
              size="lg"
              className="text-lg px-6 py-6"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reiniciar Demo
            </Button>
          </div>

          {/* Demo status */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className={`p-4 rounded-lg transition-colors ${
              isVotingActive ? 'bg-success/10 text-success' : 'bg-muted'
            }`}>
              <div className="text-2xl font-bold">{isVotingActive ? 'ACTIVA' : 'DETENIDA'}</div>
              <div className="text-sm">Estado de Votación</div>
            </div>
            
            <div className={`p-4 rounded-lg transition-colors ${
              isDemoMode ? 'bg-secondary/10 text-secondary' : 'bg-muted'
            }`}>
              <div className="text-2xl font-bold">{isDemoMode ? 'ACTIVADO' : 'DESACTIVADO'}</div>
              <div className="text-sm">Modo Auto-Voto</div>
            </div>

            <div className="p-4 rounded-lg bg-primary/10 text-primary">
              <div className="text-2xl font-bold">{totalVotes}</div>
              <div className="text-sm">Total de Votos del Demo</div>
            </div>
          </div>

          {isDemoMode && isVotingActive && (
            <div className="mt-4 p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
              <div className="flex items-center space-x-2 text-secondary">
                <Zap className="w-5 h-5 animate-bounce" />
                <span className="font-medium">Auto-votación activa</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Se están emitiendo votos aleatorios cada 1-2 segundos
              </p>
            </div>
          )}
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: Timer */}
          {isVotingActive && (
            <Card className="p-6">
              <CountdownTimer
                timeLeft={votingTimeLeft}
                isActive={isVotingActive}
                title="Temporizador del Demo"
              />
            </Card>
          )}

          {/* Right Column or Full Width: Results */}
          <div className={isVotingActive ? '' : 'lg:col-span-2'}>
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-6">
                <Settings className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Resultados del Demo</h2>
              </div>
              <VotingResults showWinner={!isVotingActive && totalVotes > 0} />
            </Card>
          </div>
        </div>

        {/* Instructions */}
        <Card className="p-6 mt-8 bg-muted/50">
          <h3 className="text-lg font-semibold mb-3">Instrucciones del Demo</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <h4 className="font-medium text-foreground mb-2">Para Comenzar:</h4>
              <ol className="list-decimal list-inside space-y-1">
                <li>Haz clic en "Iniciar Demo de Votación" para empezar</li>
                <li>Activa "Iniciar Auto-Votos" para simulación</li>
                <li>Observa los resultados actualizarse en tiempo real</li>
                <li>Usa "Reiniciar Demo" para comenzar de nuevo</li>
              </ol>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">Características que se Prueban:</h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Barras de progreso de votación en vivo</li>
                <li>Conteo de votos en tiempo real</li>
                <li>Efectos de sonido en votos</li>
                <li>Anuncio del ganador con animaciones</li>
                <li>Temporizador de cuenta regresiva de 5 minutos</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DemoPage;