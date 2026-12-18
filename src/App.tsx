import { Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import LinearEquations from './modules/algebra/LinearEquations'
import TrigExplorer from './modules/trigonometry/TrigExplorer'
import Mensuration3D from './modules/mensuration/Mensuration3D'
import Pythagoras from './modules/geometry/Pythagoras'

function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/algebra/linear-equations" element={<LinearEquations />} />
        <Route path="/trigonometry/explorer" element={<TrigExplorer />} />
        <Route path="/mensuration/shapes" element={<Mensuration3D />} />
        <Route path="/geometry/pythagoras" element={<Pythagoras />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
