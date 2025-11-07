import logo from './logo.svg';
import './App.css';
import Users from './pages/users';
import Clients from './pages/clients';
import { Route, Routes, BrowserRouter } from 'react-router-dom';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Users/>} />
          <Route path='/clients' element={<Clients/>} />
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
