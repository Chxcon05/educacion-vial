import { useState, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { motion } from 'motion/react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = localStorage.getItem('chatbot_messages');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
      }
    } catch (e) {
      console.error('Error loading chat from localStorage', e);
    }
    return [
      {
        id: '1',
        text: '¡Hola! Soy tu asistente de educación vial. Puedo ayudarte con preguntas sobre señales de tránsito, normas de circulación y consejos de seguridad. ¿En qué puedo ayudarte hoy?',
        sender: 'bot',
        timestamp: new Date(),
      },
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('chatbot_messages', JSON.stringify(messages));
    } catch (e) {
      console.error('Error saving chat to localStorage', e);
    }
  }, [messages]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const loadingMessage: Message = {
      id: 'loading',
      text: 'Escribiendo...',
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: inputValue }),
      });

      const data = await response.json();

      setMessages((prev) => prev.filter((m) => m.id !== 'loading'));

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || 'Lo siento, no pude obtener una respuesta.',
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => prev.filter((m) => m.id !== 'loading'));

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Error de conexión. Por favor intenta más tarde.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    }

    setIsLoading(false);
    setInputValue('');
  };

  const quickQuestions = [
    '¿Qué significa el semáforo amarillo?',
    '¿Cuál es el límite de velocidad en ciudad?',
    '¿Dónde no puedo estacionar?',
    '¿Quién tiene prioridad de paso?',
  ];

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-t-xl p-4 shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Bot className="text-indigo-600" />
          Asistente Virtual EduVial
        </h2>
        <p className="text-sm text-gray-600">Pregúntame sobre normas de tránsito</p>
      </div>

      <div className="flex-1 bg-white p-4 overflow-auto">
        <div className="space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'bot' ? 'bg-indigo-100' : 'bg-blue-100'
                }`}
              >
                {message.sender === 'bot' ? (
                  <Bot className="text-indigo-600" size={20} />
                ) : (
                  <User className="text-blue-600" size={20} />
                )}
              </div>
              <div
                className={`max-w-md p-4 rounded-2xl ${
                  message.sender === 'bot'
                    ? 'bg-gray-100 text-gray-800'
                    : 'bg-indigo-600 text-white'
                }`}
              >
                <p>{message.text}</p>
                <p className="text-xs mt-2 opacity-70">
                  {message.timestamp.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-white p-4">
        <div className="mb-3">
          <p className="text-sm text-gray-600 mb-2">Preguntas frecuentes:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => setInputValue(question)}
                className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm hover:bg-indigo-100 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder="Escribe tu pregunta..."
            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={handleSend}
            className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors flex items-center gap-2"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
