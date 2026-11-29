import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Landing from './pages/Landing';
import Loading from './pages/Loading';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
    <BrowserRouter>
      {/* Column layout so pages fill the space below the nav without forcing a scrollbar */}
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/analyzing" element={<Loading />} />
            <Route path="/report/:id" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
