import { useUser } from '../context/UserContext';
import { TrendingUp, Target, AlertCircle, Star, Flame, Award } from 'lucide-react';
import { Link } from 'react-router';

export function Home() {
  const { progress } = useUser();

  const recommendations = [
    { title: 'Practica estacionamiento', icon: Target, color: 'text-orange-600', path: '/learning' },
    { title: 'Quiz diario disponible', icon: Star, color: 'text-yellow-600', path: '/quiz' },
    { title: 'Identifica 5 señales nuevas', icon: AlertCircle, color: 'text-red-600', path: '/signs' },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Hola, Conductor! 👋</h2>
        <p className="text-gray-600">Tu progreso en educación vial</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-indigo-200">
          <div className="flex items-center gap-3 mb-2">
            <Award className="text-indigo-600" size={32} />
            <div>
              <p className="text-sm text-gray-600">Nivel</p>
              <p className="text-3xl font-bold text-indigo-700">{progress.level}</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Puntos</span>
              <span className="font-semibold text-indigo-600">{progress.totalPoints}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full"
                style={{ width: `${(progress.totalPoints % 200) / 2}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-green-200">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-green-600" size={32} />
            <div>
              <p className="text-sm text-gray-600">Temas dominados</p>
              <p className="text-3xl font-bold text-green-700">{progress.topicsCompleted.length}</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">¡Excelente progreso!</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-orange-200">
          <div className="flex items-center gap-3 mb-2">
            <Flame className="text-orange-600" size={32} />
            <div>
              <p className="text-sm text-gray-600">Racha diaria</p>
              <p className="text-3xl font-bold text-orange-700">{progress.dailyStreak} días</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-2">¡No pierdas el ritmo!</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Target className="text-indigo-600" />
          Temas por mejorar
        </h3>
        <div className="space-y-3">
          {progress.topicsToImprove.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
              <span className="text-gray-700">{topic}</span>
              <Link
                to="/learning"
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                Practicar
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Star className="text-yellow-600" />
          Recomendaciones personalizadas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <Link
                key={index}
                to={rec.path}
                className="flex flex-col items-center gap-3 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-indigo-200 hover:border-indigo-400 transition-all hover:shadow-md"
              >
                <Icon className={rec.color} size={40} />
                <p className="text-center font-semibold text-gray-700">{rec.title}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
