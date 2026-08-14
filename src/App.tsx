import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Background from './pages/Background';
import Usages from './pages/Usages';
import 'bootstrap/dist/css/bootstrap.min.css';
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-vh-100 bg-light d-flex flex-column">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/background" element={<Background />} />
            <Route path="/usages" element={<Usages />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}