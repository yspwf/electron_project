// import React from "react";
// import { createRoot } from 'react-dom/client';

// import App from './app';

// const root = document.getElementById('root') as HTMLElement;

// if(root) {
//     createRoot(root).render(<App/>)
// }



import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

