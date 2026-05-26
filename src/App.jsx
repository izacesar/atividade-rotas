import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css'
import Home from './paginas/Home/Home';
import Contato from './paginas/Contato/Contato';
import Rotacao from './paginas/Rotacao/Rotacao';
import Menu from './components/Menu/Menu';




const App = () => {
  return (
    <BrowserRouter>
    <Menu/>
    
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/contato' element={<Contato/>}/>
      <Route path='/rotacao' element={<Rotacao/>}/>
      <Route path='*' element={<div>Erro 404 - Pàgina não encontrada</div>}/>
    </Routes>
    </BrowserRouter>

  )

}

export default App
