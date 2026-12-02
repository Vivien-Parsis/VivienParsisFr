import { Routes, Route, useLocation } from "react-router";
import "./app.css";
import Footer from "./components/footer";
import Error404 from "./pages/error/error404";
import HomePage from "./pages/HomePage";
import MapTrain from "./pages/train/MapTrain";
import Project from "./pages/project/project";
import Header from "./components/header";
import City from "./pages/train/City";
import MentionsLegales from "./pages/legal/MentionsLegales";

function App() {
  const location = useLocation();
  const showHeader = () => {
    if (location.pathname !== "/") {
      return <Header />;
    }
  };
  return (
    <>
      {showHeader()}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/train" element={<MapTrain />} />
        <Route path="/train/city" element={<City />} />
        <Route path="/projet" element={<Project />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="*" element={<Error404 />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
