import React from 'react'; import { createRoot } from 'react-dom/client';
import { applyTheme } from './theme/colors'; import App from './App'; import './styles/global.css';
applyTheme(localStorage.getItem('theme') || 'light'); // يطبق الثيم قبل العرض
createRoot(document.getElementById('root')).render(<App/>);
