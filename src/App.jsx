import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './pages/Home';
import Tarot from './components/Tarot';
import Memory from './components/Memory';
import Blackjack from './components/Blackjack';
import GuessCard from './components/GuessCard';
import DrawCard from './components/DrawCard';
import CardRPG from './components/CardRPG';

function App() {


  return (
    <Router>
      <div className="App">
        <div className="main-content">
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/draw-card' element={<DrawCard />} />
            <Route path='guess-card' element={<GuessCard />} />
            <Route path='blackjack' element={<Blackjack />} />
            <Route path='memory' element={<Memory />} />
            <Route path='/tarot' element={<Tarot />} />
            <Route path='/card-rpg' element={<CardRPG />} />
          </Routes>

        </div>
      </div>
    </Router>
  )
}

export default App
