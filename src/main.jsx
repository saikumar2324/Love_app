import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
  0% { transform: translateY(0) scale(1); opacity: 0; }
  50% { opacity: 0.7; }
  100% { transform: translateY(-100vh) scale(1.3); opacity: 0; }
}
`;
document.head.appendChild(style);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
