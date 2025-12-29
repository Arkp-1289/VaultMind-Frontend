import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import api from '../../api'

const Register = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    
const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        console.log(username, password)
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        } else{
        try{
            // const res = await axios.post("http://localhost:8080/user/register", {
            //    userId: username,
            //   password: password,
            //   confirmPassword: confirmPassword
            // })
            const res = await api.post("/user/register",{
              userId: username,
              password: password,
              confirmPassword: confirmPassword
            })
            console.log(res.data);
            alert(res.data);
            navigate("/home");
            setError("Login successful"); // Optional, as we redirect immediately
        }
        catch (error) {
            setError("UserId already  exists");
        }
    }};  


  return (
    <div className="auth-container">
      <div className="glass-card auth-card">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Create Account</h2>

        {error && <p style={{ color: "var(--error-color)", marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Register
          </button>
        </form>

        <p className="text-muted" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          Already have an account? <Link to="/" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold' }}>Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register