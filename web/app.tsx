// import React from "react";

// export const App = () => {
//     return (
//         <>
//             hello vite + electron
//         </>
//     )
// }

import { useState } from 'react';

// 使用 Preload 暴露的 API
declare global {
  interface Window {
    electronAPI: {
      minimize: () => void;
      maximize: () => void;
      close: () => void;
      platform: string;
    };
  }
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Electron + Vite + React</h1>
      <p>Platform: {window.electronAPI.platform}</p>
      <p>node: {window.electronAPI.node}</p>
      <p>electron: {window.electronAPI.electron}</p>
      
      <div className="window-controls">
        <button onClick={() => window.electronAPI.minimize()}>最小化</button>
        <button onClick={() => window.electronAPI.maximize()}>最大化</button>
        <button onClick={() => window.electronAPI.close()}>关闭</button>
      </div>
      
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>
    </div>
  );
}

export default App;