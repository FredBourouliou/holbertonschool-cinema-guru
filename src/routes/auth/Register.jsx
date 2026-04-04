import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";
import Input from "../../components/general/Input";
import Button from "../../components/general/Button";
import "./auth.css";

function Register({ username, password, setUsername, setPassword }) {
  return (
    <div className="auth-fields">
      <Input
        label="Username"
        type="text"
        className="auth-input"
        value={username}
        setValue={setUsername}
        icon={faUser}
      />
      <Input
        label="Password"
        type="password"
        className="auth-input"
        value={password}
        setValue={setPassword}
        icon={faLock}
      />
      <Button label="Sign Up" className="auth-submit" />
    </div>
  );
}

export default Register;
