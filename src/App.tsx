import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from "./pages/landingpage";
import HomePage from "./pages/homepage";
import MovieSearch from "./components/moviesearch";
import MovieGrid from "./pages/moviegridpage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/search" element={<MovieSearch />} />
        <Route path="/movies" element={<MovieGrid />} />
      </Routes>
    </Router>
  );
}

export default App;
