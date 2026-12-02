
import { House, MapPin, UserRound } from "lucide-react";

function BottomNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "home", label: "Home", icon: House },
    { id: "nearby", label: "Nearby", icon: MapPin },
    { id: "profile", label: "Profile", icon: UserRound }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item ${activeTab === id ? "active" : ""}`}
          onClick={() => setActiveTab(id)}
        >
          <Icon size={23} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNavigation;
