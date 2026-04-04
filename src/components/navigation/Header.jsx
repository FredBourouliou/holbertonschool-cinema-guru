import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import "./navigation.css";

function Header({ userUsername, setIsLoggedIn }) {
  const logout = () => {
    localStorage.removeItem("accessToken");
    setIsLoggedIn(false);
  };

  return (
    <nav className="header">
      <div className="header-left">
        <img src="https://picsum.photos/100/100" alt="avatar" />
        <p>Welcome, {userUsername}</p>
      </div>
      <div className="header-right">
        <span className="logout" onClick={logout}>
          <FontAwesomeIcon icon={faArrowRightFromBracket} />
          Logout
        </span>
      </div>
    </nav>
  );
}

export default Header;
