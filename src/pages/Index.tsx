import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { 
  Monitor, 
  Smartphone, 
  TestTube, 
  Vote, 
  Users, 
  Clock,
  ArrowRight,
  Zap
} from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-primary">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Vote className="w-12 h-12 text-white" />
            <h1 className="text-5xl md:text-7xl font-bold text-white">
              Votación en Vivo
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-white/80 mb-4">
            Sistema de votación en tiempo real para conferencias de tecnología
          </p>
          <p className="text-white/60 max-w-2xl mx-auto">
            Involucra a tu audiencia con sesiones de votación interactivas. Obtén retroalimentación instantánea, 
            ve resultados en vivo y toma decisiones basadas en datos juntos.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 text-center hover:shadow-custom-lg transition-shadow">
            <Monitor className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Vista del Presentador</h3>
            <p className="text-muted-foreground mb-4">
              Controla la sesión de votación con códigos QR, resultados en vivo y temporizadores de cuenta regresiva.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-primary">
              <Clock className="w-4 h-4" />
              <span>Sesiones de votación de 5 minutos</span>
            </div>
          </Card>

          <Card className="p-8 text-center hover:shadow-custom-lg transition-shadow">
            <Smartphone className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Votación Móvil</h3>
            <p className="text-muted-foreground mb-4">
              Diseño responsivo optimizado para teléfonos móviles con votación simple y táctil.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-secondary">
              <Users className="w-4 h-4" />
              <span>Un voto por dispositivo</span>
            </div>
          </Card>

          <Card className="p-8 text-center hover:shadow-custom-lg transition-shadow">
            <Zap className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-3">Resultados en Tiempo Real</h3>
            <p className="text-muted-foreground mb-4">
              Observa los votos llegando con barras de progreso en vivo, animaciones y efectos de sonido.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-accent">
              <TestTube className="w-4 h-4" />
              <span>Modo demo incluido</span>
            </div>
          </Card>
        </div>

        {/* Navigation Buttons */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Link to="/admin">
            <Button 
              size="lg" 
              className="w-full bg-gradient-primary hover:scale-105 transition-transform text-lg py-8"
            >
              <Monitor className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="font-semibold">Vista del Presentador</div>
                <div className="text-sm opacity-80">Controla la sesión de votación</div>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto" />
            </Button>
          </Link>

          <Link to="/vote">
            <Button 
              size="lg" 
              variant="secondary"
              className="w-full hover:scale-105 transition-transform text-lg py-8"
            >
              <Smartphone className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="font-semibold">Votar Ahora</div>
                <div className="text-sm opacity-80">Emite tu voto</div>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto" />
            </Button>
          </Link>

          <Link to="/demo">
            <Button 
              size="lg" 
              variant="outline"
              className="w-full hover:scale-105 transition-transform text-lg py-8"
            >
              <TestTube className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="font-semibold">Modo Demo</div>
                <div className="text-sm opacity-80">Prueba el sistema</div>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto" />
            </Button>
          </Link>
        </div>

        {/* Quick Info */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-6 bg-white/10 backdrop-blur-sm border-white/20">
            <h3 className="text-xl font-semibold text-white mb-3">
              🚀 ¿Listo para tu Conferencia de Tecnología?
            </h3>
            <p className="text-white/80 mb-4">
              Este sistema de votación funciona completamente en tu navegador - ¡no necesita configuración de backend! 
              Perfecto para eventos únicos con cientos de asistentes.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-white/70">
                ✅ No necesita base de datos
              </div>
              <div className="text-white/70">
                ✅ Diseño móvil primero
              </div>
              <div className="text-white/70">
                ✅ Actualizaciones en tiempo real
              </div>
              <div className="text-white/70">
                ✅ Efectos de sonido y animaciones
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
