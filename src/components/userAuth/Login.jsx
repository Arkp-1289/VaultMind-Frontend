import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api'


const Login = () => {


    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { user } = useAuth();

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        console.log(username, password)
        if (username=="" || password==""){
            setError("Please fill all the fields")
        } else{
            setError(null)
        try{
            // const res = await axios.post("http://localhost:8080/user/login", {
            //    userId: username,
            //   password: password
            // })
            const res=await api.post("/user/login",{
                userId: username,
                password: password
            })
            console.log(res.data);
            console.log(res.data.token);
            console.log(res.data.userId);
            login(res.data);
            navigate("/home");
            console.log("user: ",user.userId);
            setError("Login successful"); 
        }
        catch (error) {
            setError("Invalid credentials!😒");
        }
     } };
    return (
      <div className="auth-container">
        <div className="glass-card auth-card">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Login</h2>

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

            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Login
            </button>
          </form>

          <p className="text-muted" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            Don&apos;t have an account? <Link to="/register" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold' }}>Sign Up</Link>
          </p>
        </div>
      </div>
    )
}   

export default Login