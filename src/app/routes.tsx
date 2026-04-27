import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Home } from './components/Home';
import { Learning } from './components/Learning';
import { Chatbot } from './components/Chatbot';
import { SignRecognition } from './components/SignRecognition';
import { Quiz } from './components/Quiz';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'learning', Component: Learning },
      { path: 'chatbot', Component: Chatbot },
      { path: 'signs', Component: SignRecognition },
      { path: 'quiz', Component: Quiz },
    ],
  },
]);
