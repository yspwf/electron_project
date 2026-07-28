import { useState } from 'react';
import  AppRouter  from './router';

function App() {
  const [count, setCount] = useState(0);

  const msg = async () => {
    console.log(await window.electronAPI.mem())
    console.log(await window.electronAPI.disks())
    const msg = await window.electronAPI.getMessage();
    console.log("msg", msg);
  }

  return (
    <div className="app">
      <h1>Electron + Vite + React</h1>
      <p>Platform: {window.electronAPI.platform}</p>
      <p>node: {window.electronAPI.node}</p>
      <p>electron: {window.electronAPI.electron}</p>


      <p>electron: {window.electronAPI.electron}</p>

      <button onClick={msg}>getMessage</button>

      <div className="window-controls">
        <button onClick={() => window.electronAPI.minimize()}>Minimize</button>
        <button onClick={() => window.electronAPI.maximize()}>Maximize</button>
        <button onClick={() => window.electronAPI.close()}>Close</button>
      </div>

      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>

      <AppRouter/>
    </div>
  );
}

export default App;
