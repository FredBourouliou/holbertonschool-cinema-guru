import { useState } from "react";
import axios from "axios";
import Login from "./Login";
import Register from "./Register";
import Button from "../../components/general/Button";
import "./auth.css";

function Authentication({ setIsLoggedIn, setUserUsername }) {
  const [_switch, setSwitch] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const route = _switch ? "/api/auth/login" : "/api/auth/register";
    axios
      .post(route, { username, password })
      .then((res) => {
        localStorage.setItem("accessToken", res.data.accessToken);
        setUserUsername(username);
        setIsLoggedIn(true);
      })
      .catch(() => {});
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-header">
          <Button
            label="Sign In"
            className={_switch ? "active" : ""}
            onClick={() => setSwitch(true)}
          />
          <Button
            label="Sign Up"
            className={_switch ? "" : "active"}
            onClick={() => setSwitch(false)}
          />
        </div>
        {_switch ? (
          <Login
            username={username}
            password={password}
            setUsername={setUsername}
            setPassword={setPassword}
          />
        ) : (
          <Register
            username={username}
            password={password}
            setUsername={setUsername}
            setPassword={setPassword}
          />
        )}
      </form>
    </div>
  );
}

export default Authentication;
