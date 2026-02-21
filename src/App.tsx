import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DayPage from './pages/DayPage';
import Layout from './components/Layout';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/day/:id" element={<DayPage />} />
        </Route>
      </Routes>
    </Router>
  );
}
