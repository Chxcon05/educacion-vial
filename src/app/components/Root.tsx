import { Outlet, Link, useLocation } from 'react-router';
import { Home, BookOpen, MessageCircle, Camera, Trophy } from 'lucide-react';
import { UserProvider } from '../context/UserContext';

export function Root() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Inicio' },
    { path: '/learning', icon: BookOpen, label: 'Aprender' },
    { path: '/chatbot', icon: MessageCircle, label: 'Chat' },
    { path: '/signs', icon: Camera, label: 'Señales' },
    { path: '/quiz', icon: Trophy, label: 'Quiz' },
  ];

  return (
    <UserProvider>
      <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-md px-6 py-4">
          <h1 className="text-2xl font-bold text-indigo-700">🚗 EduVial</h1>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>

        <nav className="bg-white border-t border-gray-200 px-4 py-2 shadow-lg">
          <div className="flex justify-around max-w-2xl mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                    isActive ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </UserProvider>
  );
}
