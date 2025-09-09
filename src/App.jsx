import './App.css';
import Register from './components/Register';
import Login from './components/Login';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import {AuthProvider} from './components/AuthContext'
import Createpoll from './components/Createpoll'
import Details from './components/Details'
function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path='/dash' element={<Dashboard/>}/>
        <Route path='/create' element={<Createpoll/>}/>
        <Route path='/poll/:id' element={<Details/>}/>
      </Routes>
    </Router>
    </AuthProvider>
  );
}

export default App;
