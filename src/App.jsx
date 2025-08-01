import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Autor from './pages/Autor.jsx';
import PublicoAlvo from './pages/Publicoalvo.jsx';
import Leo from './pages/Leo.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/autor" element={<Autor />} />
        <Route path="/publico-alvo" element={<PublicoAlvo />} />
        <Route path="/leo" element={<Leo />} />
      </Routes>
    </Router>
  );
}

export default App;
