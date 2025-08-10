import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';

function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/login" element={<LoginPage />} />
    //     {/* <Route path="/" element={<Home />} /> */}

    //     <Route path="/home" element={<HomePage />} />
    //     <Route path="*" element={<Navigate to="/login" replace />} />
    //   </Routes>
    // </BrowserRouter>
    // <BrowserRouter>
    //   <Routes>
    //     {/* Ruta raíz: si no hay sesión, al login; si hay sesión, al home */}
    //     <Route path="/" element={<Navigate to="/login" replace />} />
    //     <Route path="/login" element={<LoginPage />} />
    //     <Route path="/home" element={<HomePage />} />

    //     {/* 404 */}
    //     <Route path="*" element={<h3>404 - Página no encontrada</h3>} />
    //   </Routes>
    // </BrowserRouter>

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<HomePage />} />
        {/* Cualquier ruta que NO exista, al login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>



  );
}

export default App;
