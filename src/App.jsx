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
import { AuthProvider } from './context/AuthContext';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import ApiDataPage from './pages/ApiDataPage';


function App() {
  return (
    <AuthProvider>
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
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/api-data" element={<ApiDataPage />} />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;