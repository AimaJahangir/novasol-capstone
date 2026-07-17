import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Dashboard />
      </main>
    </>
  );
}

export default App;