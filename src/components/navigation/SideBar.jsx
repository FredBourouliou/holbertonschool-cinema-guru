import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolder,
  faStar,
  faClock,
  faArrowLeft,
  faArrowRight,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";
import Activity from "../Activity";
import "./navigation.css";

function SideBar() {
  const [selected, setSelected] = useState("home");
  const [small, setSmall] = useState(true);
  const [activities, setActivities] = useState([]);
  const [showActivities, setShowActivities] = useState(false);
  const navigate = useNavigate();

  const setPage = (pageName) => {
    setSelected(pageName);
    const routes = {
      Home: "/home",
      Favorites: "/favorites",
      "Watch Later": "/watchlater",
    };
    navigate(routes[pageName]);
  };

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    axios
      .get("/api/activity", {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((res) => {
        setActivities(res.data);
      })
      .catch(() => {});
  }, []);

  const pages = [
    { name: "Home", icon: faFolder },
    { name: "Favorites", icon: faStar },
    { name: "Watch Later", icon: faClock },
  ];

  return (
    <nav className={`sidebar ${small ? "small" : ""}`}>
      <div
        className="sidebar-toggle"
        onClick={() => setSmall(!small)}
      >
        <FontAwesomeIcon icon={small ? faArrowRight : faArrowLeft} />
      </div>
      <ul className="sidebar-nav">
        {pages.map((page) => (
          <li
            key={page.name}
            className={selected === page.name ? "active" : ""}
            onClick={() => setPage(page.name)}
          >
            <FontAwesomeIcon icon={page.icon} />
            {!small && <span>{page.name}</span>}
          </li>
        ))}
      </ul>
      <ul className="sidebar-activities">
        <li
          className="activities-header"
          onClick={() => setShowActivities(!showActivities)}
        >
          <FontAwesomeIcon icon={faBolt} />
          {!small && <span>Latest Activities</span>}
        </li>
        {showActivities &&
          !small &&
          activities.slice(0, 10).map((activity, index) => (
            <Activity key={index} activity={activity} />
          ))}
      </ul>
    </nav>
  );
}

export default SideBar;
