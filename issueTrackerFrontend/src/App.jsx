import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import IssueDetailPage from "./pages/IssueDetailPage";
import "./App.css";

function App() {
  return (
      <div className="container">
        <h1>
          <Link to="/" className="home-link">Issue Tracker</Link>
        </h1>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/issues/:id" element={<IssueDetailPage />} />
        </Routes>
      </div>
  );
}

export default App;