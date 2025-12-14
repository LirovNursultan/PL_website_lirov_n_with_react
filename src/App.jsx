import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MissionDetail from './pages/MissionDetail';
import SpaceFoodList from './pages/SpaceFoodList'; 
import SpaceFoodDetail from './pages/SpaceFoodDetail'; 
import CreateFoodItem from './pages/CreateFoodItem'; 
import UpdateFoodItem from './pages/UpdateFoodItem'; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mission/:id" element={<MissionDetail />} />
            <Route path="/space-food" element={<SpaceFoodList />} />
            <Route path="/space-food/:id" element={<SpaceFoodDetail />} />
            <Route path="/space-food/create" element={<CreateFoodItem />} />
            <Route path="/space-food/edit/:id" element={<UpdateFoodItem />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;