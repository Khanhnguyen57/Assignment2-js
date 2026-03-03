import { Routes, Route } from 'react-router-dom';
import Browse from './pages/browse/browse' 
import Search from './pages/search/search'; 

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Browse/>} />
        <Route path="/browse" element={<Browse/>} />
        <Route path="/search" element={<Search/>} />
      </Routes>
    </div>
  );
}

export default App;