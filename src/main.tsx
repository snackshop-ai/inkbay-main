import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { applyAppTheme, readAppTheme } from './theme';
import './index.css';

applyAppTheme(readAppTheme());

createRoot(document.getElementById('root')!).render(<App />);
