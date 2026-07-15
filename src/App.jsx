import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Addlabentry from "./components/Addlabentry";
import Viewlabentry from "./components/Viewlabentry";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Addlabentry />} />
        <Route path="/addlabentry" element={<Addlabentry />} />
        <Route path="/viewlabentry" element={<Viewlabentry />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;