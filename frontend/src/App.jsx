import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroViews from './views/HeroViews';
import HeroDetail from './views/HeroDetail';
import NotificationProvider from './components/NotificationProvider';

function App() {
  return (
    <Router>
      <NotificationProvider>
        <Navbar />
        <div className="main-content">
          <div className="container fade-in">
            <Routes>
              <Route path="/" element={<HeroViews filter="all" />} />
              <Route path="/marvel" element={<HeroViews filter="Marvel" />} />
              <Route path="/dc" element={<HeroViews filter="DC" />} />
              <Route path="/detail/:id" element={<HeroDetail />} />
            </Routes>
          </div>
        </div>
      </NotificationProvider>
    </Router>
  );
}

export default App;
