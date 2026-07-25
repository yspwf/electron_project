import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Electron + Vite + React</h1>
      <p>Platform: {window.electronAPI.platform}</p>
      <p>node: {window.electronAPI.node}</p>
      <p>electron: {window.electronAPI.electron}</p>

      <div className="window-controls">
        <button onClick={() => window.electronAPI.minimize()}>Minimize</button>
        <button onClick={() => window.electronAPI.maximize()}>Maximize</button>
        <button onClick={() => window.electronAPI.close()}>Close</button>
      </div>

      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
    </div>
  );
}

export default App;
