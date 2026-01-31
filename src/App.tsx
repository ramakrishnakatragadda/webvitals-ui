import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import Loading from './pages/Loading';
import Dashboard from './pages/Dashboard';

const App = () => {

  return (
    <BrowserRouter>
      <div>
        <Navigation />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/analyzing" element={<Loading />} />
          <Route path="/report/:id" element={<Dashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App
