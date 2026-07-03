import Navbar from "./components/navbar";
import Hero from "./components/hero";
import About from "./components/About";

function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-white">
      <Navbar />
      <Hero />
      <About />
    </div>
  );
}

export default App;