import { useState } from 'react';
import { Trophy, Clock, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useUser } from '../context/UserContext';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: '¿Cuál es la distancia mínima para estacionar desde una esquina?',
    options: ['3 metros', '5 metros', '10 metros', '15 metros'],
    correctAnswer: 1,
    explanation: 'Debes mantener al menos 5 metros de distancia desde la esquina para no obstruir la visibilidad.',
  },
  {
    id: 2,
    question: '¿Qué indica una línea amarilla continua en el pavimento?',
    options: [
      'Permitido estacionar',
      'Prohibido estacionar',
      'Zona de carga',
      'Carril exclusivo',
    ],
    correctAnswer: 1,
    explanation: 'Una línea amarilla continua indica prohibición de estacionamiento en ese lugar.',
  },
  {
    id: 3,
    question: '¿Cuál es el límite de velocidad en zona escolar?',
    options: ['20 km/h', '30 km/h', '40 km/h', '50 km/h'],
    correctAnswer: 1,
    explanation: 'En zonas escolares el límite es 30 km/h para proteger a los niños.',
  },
  {
    id: 4,
    question: '¿Cuándo debes usar las luces intermitentes de emergencia?',
    options: [
      'Al estacionar en doble fila',
      'En caso de emergencia o avería',
      'Al llover',
      'En la noche',
    ],
    correctAnswer: 1,
    explanation: 'Las luces de emergencia solo deben usarse en caso de avería o emergencia real.',
  },
  {
    id: 5,
    question: '¿Qué significa una luz roja intermitente en un semáforo?',
    options: [
      'Avanzar con precaución',
      'Detenerse como en señal de PARE',
      'Reducir velocidad',
      'Ceder el paso',
    ],
    correctAnswer: 1,
    explanation: 'La luz roja intermitente tiene el mismo significado que una señal de PARE: detención obligatoria.',
  },
];

export function Quiz() {
  const { addPoints, updateProgress, progress } = useUser();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === quizQuestions[currentQuestion].correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
      addPoints(50);
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(30);
      } else {
        setQuizComplete(true);
        updateProgress({ quizzesTaken: progress.quizzesTaken + 1 });
      }
    }, 3000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
    setTimeLeft(30);
  };

  if (quizComplete) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="p-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-xl p-8 shadow-lg text-center"
        >
          <div className="mb-6">
            <p className="text-6xl mb-4">{percentage >= 70 ? '🎉' : '💪'}</p>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {percentage >= 70 ? '¡Excelente trabajo!' : '¡Sigue practicando!'}
            </h2>
            <p className="text-gray-600">Has completado el quiz</p>
          </div>

          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg p-6 mb-6">
            <p className="text-5xl font-bold text-indigo-700 mb-2">{percentage}%</p>
            <p className="text-gray-700">
              {score} de {quizQuestions.length} correctas
            </p>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">Puntos ganados</span>
              <span className="font-bold text-green-600">+{score * 50} pts</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Quizzes completados</span>
              <span className="font-bold text-blue-600">{progress.quizzesTaken}</span>
            </div>
          </div>

          <button
            onClick={restartQuiz}
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <RotateCcw size={20} />
            Intentar de nuevo
          </button>
        </motion.div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Trophy className="text-yellow-600" />
          Quiz de Educación Vial
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-white rounded-full shadow-md">
              <span className="text-gray-600">
                Pregunta {currentQuestion + 1}/{quizQuestions.length}
              </span>
            </div>
            <div className="px-4 py-2 bg-white rounded-full shadow-md">
              <span className="font-bold text-indigo-600">{score} correctas</span>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
            <Clock className="text-orange-600" size={20} />
            <span className="font-bold text-orange-600">{timeLeft}s</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-lg">
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <motion.div key={currentQuestion} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{question.question}</h3>

          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              let bgColor = 'bg-gray-50 border-gray-300 hover:bg-indigo-50 hover:border-indigo-500';

              if (showResult) {
                if (index === question.correctAnswer) {
                  bgColor = 'bg-green-100 border-green-500';
                } else if (index === selectedAnswer) {
                  bgColor = 'bg-red-100 border-red-500';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${bgColor} ${
                    selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">{option}</span>
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle className="text-green-600" size={24} />
                    )}
                    {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                      <XCircle className="text-red-600" size={24} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg ${
                selectedAnswer === question.correctAnswer
                  ? 'bg-green-100 border-2 border-green-500'
                  : 'bg-red-100 border-2 border-red-500'
              }`}
            >
              <p className="font-bold text-gray-800 mb-2">
                {selectedAnswer === question.correctAnswer ? '✅ ¡Correcto!' : '❌ Incorrecto'}
              </p>
              <p className="text-gray-700">{question.explanation}</p>
              {selectedAnswer === question.correctAnswer && (
                <p className="mt-2 font-bold text-green-700">+50 puntos</p>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
