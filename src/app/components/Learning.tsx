import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useUser } from '../context/UserContext';
import { motion } from 'motion/react';
import { Trophy, Star, Zap, Gift, CheckCircle } from 'lucide-react';

interface DraggableItem {
  id: string;
  text: string;
  correctZone: string;
}

const DraggableSign = ({ item }: { item: DraggableItem }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'sign',
    item,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg shadow-md cursor-move border-2 border-indigo-300 ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <p className="text-center font-semibold text-gray-700">{item.text}</p>
    </div>
  );
};

const DropZone = ({
  zone,
  onDrop,
  dropped,
}: {
  zone: string;
  onDrop: (item: DraggableItem) => void;
  dropped: boolean;
}) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'sign',
    drop: (item: DraggableItem) => onDrop(item),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div
      ref={drop}
      className={`min-h-32 p-6 rounded-xl border-4 border-dashed transition-all ${
        dropped
          ? 'bg-green-100 border-green-500'
          : isOver
          ? 'bg-blue-100 border-blue-500'
          : 'bg-gray-50 border-gray-300'
      }`}
    >
      <p className="text-center font-semibold text-gray-700 mb-2">{zone}</p>
      {dropped && (
        <div className="flex justify-center">
          <CheckCircle className="text-green-600" size={32} />
        </div>
      )}
    </div>
  );
};

export function Learning() {
  const { progress, addPoints } = useUser();
  const [currentLevel, setCurrentLevel] = useState(1);
  const [points, setPoints] = useState(0);
  const [droppedItems, setDroppedItems] = useState<Record<string, boolean>>({});
  const [showScenario, setShowScenario] = useState(false);
  const [scenarioAnswer, setScenarioAnswer] = useState<string | null>(null);

  const draggableItems: DraggableItem[] = [
    { id: '1', text: '🛑 Señal de PARE', correctZone: 'Regulatorias' },
    { id: '2', text: '⚠️ Curva peligrosa', correctZone: 'Preventivas' },
    { id: '3', text: 'ℹ️ Hospital cercano', correctZone: 'Informativas' },
  ];

  const zones = ['Regulatorias', 'Preventivas', 'Informativas'];

  const handleDrop = (item: DraggableItem) => {
    if (droppedItems[item.correctZone]) return;

    setDroppedItems((prev) => ({ ...prev, [item.correctZone]: true }));
    const earnedPoints = 50;
    setPoints((prev) => prev + earnedPoints);
    addPoints(earnedPoints);
  };

  const handleScenarioAnswer = (answer: string) => {
    setScenarioAnswer(answer);
    if (answer === 'correct') {
      const earnedPoints = 100;
      setPoints((prev) => prev + earnedPoints);
      addPoints(earnedPoints);
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">🎮 Aprendizaje Gamificado</h2>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Trophy className="text-yellow-600" size={24} />
              <span className="font-bold text-gray-800">{points} pts</span>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
              <Star className="text-indigo-600" size={24} />
              <span className="font-bold text-gray-800">Nivel {currentLevel}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Zap className="text-yellow-600" />
              Reto diario: Clasifica las señales
            </h3>
            <p className="text-gray-600 mb-4">Arrastra cada señal a su categoría correcta</p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {zones.map((zone) => (
                <DropZone key={zone} zone={zone} onDrop={handleDrop} dropped={droppedItems[zone]} />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {draggableItems.map((item) => (
                <DraggableSign key={item.id} item={item} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Gift className="text-pink-600" />
              Escenario interactivo
            </h3>
            <div className="mb-4">
              <div className="bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg p-8 text-white text-center mb-4">
                <p className="text-6xl mb-2">🚗 🚦</p>
                <p className="text-lg font-semibold">
                  Llegas a una intersección con semáforo en amarillo intermitente
                </p>
              </div>

              {!scenarioAnswer ? (
                <div className="space-y-3">
                  <button
                    onClick={() => handleScenarioAnswer('correct')}
                    className="w-full p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border-2 border-blue-300 transition-colors text-left"
                  >
                    <span className="font-semibold">Reducir velocidad y ceder el paso con precaución</span>
                  </button>
                  <button
                    onClick={() => handleScenarioAnswer('wrong')}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border-2 border-gray-300 transition-colors text-left"
                  >
                    Acelerar para pasar rápidamente
                  </button>
                  <button
                    onClick={() => handleScenarioAnswer('wrong')}
                    className="w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg border-2 border-gray-300 transition-colors text-left"
                  >
                    Detenerse completamente como en luz roja
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`p-6 rounded-lg ${
                    scenarioAnswer === 'correct' ? 'bg-green-100 border-2 border-green-500' : 'bg-red-100 border-2 border-red-500'
                  }`}
                >
                  <p className="text-2xl mb-2">{scenarioAnswer === 'correct' ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
                  <p className="text-gray-700">
                    {scenarioAnswer === 'correct'
                      ? 'El amarillo intermitente indica precaución. Debes reducir velocidad y ceder el paso.'
                      : 'Recuerda: amarillo intermitente significa precaución, no acelerar ni detenerse por completo.'}
                  </p>
                  {scenarioAnswer === 'correct' && <p className="mt-2 font-bold text-green-700">+100 puntos 🎉</p>}
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white shadow-lg">
          <h3 className="text-2xl font-bold mb-3">🎁 Niveles desbloqueables</h3>
          <div className="grid grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={`p-4 rounded-lg text-center ${
                  level <= currentLevel ? 'bg-white text-purple-700' : 'bg-purple-700 bg-opacity-50 text-white'
                }`}
              >
                <p className="text-3xl mb-1">{level <= currentLevel ? '🏆' : '🔒'}</p>
                <p className="font-bold">Nivel {level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DndProvider>
  );
}
