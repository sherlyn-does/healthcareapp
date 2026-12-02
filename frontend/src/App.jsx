
import { useState } from "react";
import Home from "./pages/Home";
import Nearby from "./pages/Nearby";
import Profile from "./pages/Profile";
import BottomNavigation from "./components/BottomNavigation";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-container">
      <main className="page-content">
        {activeTab === "home" && <Home />}
        {activeTab === "nearby" && <Nearby />}
        {activeTab === "profile" && <Profile />}
      </main>

      <BottomNavigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </div>
  );
}

export default App;
