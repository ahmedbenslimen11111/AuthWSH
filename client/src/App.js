import { Route, Routes } from 'react-router-dom';
import './App.css';
import NavAuth from './Components/NavAuth';
import Home from './Components/Home';
import Login from './Components/Login';
import Register from './Components/Register';
import Profil from './Components/Profil';
import PrivateRoute from './Components/PrivateRoute';
import ErrorAff from './Components/ErrorAff';

function App() {
  return (
    <div>
      <NavAuth/>
      <ErrorAff/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Login' element={<Login/>} />
        <Route path='/Register' element={<Register/>} />
        <Route path='/Profil' element={<PrivateRoute><Profil/></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default App;
