import { useState, useEffect } from 'react';
import { Camera, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useUser } from '../context/UserContext';

interface TrafficSign {
  id: string;
  emoji: string;
  name: string;
  category: string;
  description: string;
}

const trafficSigns: TrafficSign[] = [
  { id: '1', emoji: '🛑', name: 'PARE', category: 'Regulatoria', description: 'Detención obligatoria' },
  { id: '2', emoji: '⚠️', name: 'Precaución', category: 'Preventiva', description: 'Peligro adelante' },
  { id: '3', emoji: '🚫', name: 'Prohibido', category: 'Regulatoria', description: 'Acceso prohibido' },
  { id: '4', emoji: '➡️', name: 'Giro derecha', category: 'Regulatoria', description: 'Giro obligatorio a la derecha' },
  { id: '5', emoji: '⬅️', name: 'Giro izquierda', category: 'Regulatoria', description: 'Giro obligatorio a la izquierda' },
  { id: '6', emoji: '🏥', name: 'Hospital', category: 'Informativa', description: 'Centro médico cercano' },
  { id: '7', emoji: '⛽', name: 'Gasolinera', category: 'Informativa', description: 'Estación de servicio' },
  { id: '8', emoji: '🚸', name: 'Zona escolar', category: 'Preventiva', description: 'Cruce de escolares' },
];

export function SignRecognition() {
  const { addPoints, updateProgress, progress } = useUser();
  const [currentSign, setCurrentSign] = useState<TrafficSign>(trafficSigns[0]);
  const [options, setOptions] = useState<TrafficSign[]>([]);
  const [result, setResult] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState(0);

  const generateQuestion = () => {
    const randomSign = trafficSigns[Math.floor(Math.random() * trafficSigns.length)];
    const otherSigns = trafficSigns.filter((s) => s.id !== randomSign.id);
    const shuffledOthers = otherSigns.sort(() => 0.5 - Math.random()).slice(0, 3);
    const allOptions = [randomSign, ...shuffledOthers].sort(() => 0.5 - Math.random());

    setCurrentSign(randomSign);
    setOptions(allOptions);
    setResult(null);
  };

  const handleAnswer = (selectedSign: TrafficSign) => {
    if (selectedSign.id === currentSign.id) {
      setResult('correct');
      setScore((prev) => prev + 1);
      addPoints(30);
      updateProgress({ signalsRecognized: progress.signalsRecognized + 1 });
    } else {
      setResult('incorrect');
    }

    setTimeout(() => {
      generateQuestion();
    }, 2000);
  };

  useEffect(() => {
    generateQuestion();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Camera className="text-indigo-600" />
          Reconocimiento de Señales
        </h2>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-white rounded-full shadow-md">
            <span className="font-bold text-indigo-600">{score} correctas</span>
          </div>
          <div className="px-4 py-2 bg-white rounded-full shadow-md">
            <span className="text-gray-600">Total identificadas: {progress.signalsRecognized}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-lg mb-6">
        <motion.div
          key={currentSign.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center mb-6"
        >
          <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-48 h-48 mx-auto rounded-2xl flex items-center justify-center mb-4 shadow-lg">
            <p className="text-9xl">{currentSign.emoji}</p>
          </div>
          <p className="text-xl font-semibold text-gray-700">¿Qué señal es esta?</p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {options.map((sign) => (
            <motion.button
              key={sign.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleAnswer(sign)}
              disabled={result !== null}
              className={`p-6 rounded-xl border-2 transition-all ${
                result === 'correct' && sign.id === currentSign.id
                  ? 'bg-green-100 border-green-500'
                  : result === 'incorrect' && sign.id === currentSign.id
                  ? 'bg-red-100 border-red-500'
                  : 'bg-gray-50 border-gray-300 hover:border-indigo-500 hover:bg-indigo-50'
              }`}
            >
              <p className="font-semibold text-gray-800">{sign.name}</p>
              <p className="text-sm text-gray-600">{sign.category}</p>
            </motion.button>
          ))}
        </div>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${
              result === 'correct' ? 'bg-green-100 border-2 border-green-500' : 'bg-red-100 border-2 border-red-500'
            }`}
          >
            {result === 'correct' ? (
              <>
                <CheckCircle className="text-green-600" size={32} />
                <div>
                  <p className="font-bold text-green-800">¡Correcto! +30 puntos</p>
                  <p className="text-sm text-gray-700">{currentSign.description}</p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="text-red-600" size={32} />
                <div>
                  <p className="font-bold text-red-800">Incorrecto</p>
                  <p className="text-sm text-gray-700">
                    La respuesta correcta es: {currentSign.name} - {currentSign.description}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trafficSigns.slice(0, 8).map((sign) => (
          <div key={sign.id} className="bg-white p-4 rounded-lg shadow-md text-center">
            <p className="text-4xl mb-2">{sign.emoji}</p>
            <p className="font-semibold text-gray-800 text-sm">{sign.name}</p>
            <p className="text-xs text-gray-600">{sign.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
