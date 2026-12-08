import { Link, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar";
import Counter from "./Head";
import Table from "./table.jsx";

function Home() {
  return (
    <main className="app-shell home-shell">
      <section className="home-card">
        <p className="eyebrow">React exercises</p>
        <h1>Welcome</h1>
        <p className="home-description">
          Use the navigation bar to explore counter operations and user CRUD operations.
        </p>
        <div className="home-actions">
          <Link className="home-link primary" to="/counter">Open Counter</Link>
          <Link className="home-link secondary" to="/users">Manage Users</Link>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/users" element={<Table />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
