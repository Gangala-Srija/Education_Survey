
import React, { useState } from 'react';
import '../login/Login.css';
import { FaRegEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showpassword, setshowpassword] = useState(false);

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const [role, setRole] = useState('');

//     const handleLogin = async (e) => {
//         e.preventDefault();

//         let newErrors = {};

//         if (!email.trim()) {
//             newErrors.email = 'Please enter email';
//         } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//             newErrors.email = 'Please enter a valid email';
//         }

//         if (!password) {
//             newErrors.password = 'Please enter password';
//         }

//         setErrors(newErrors);
//         setMessage('');

//         if (Object.keys(newErrors).length > 0) return;

//         try {
//             setLoading(true);

//             const response = await fetch('/api/login/', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify({
//                     email: email.trim(),
//                     password: password,
//                     role: role
//                 })
//             });
//             if (!role) {
//     newErrors.role = 'Please select user role';
// }

//             const data = await response.json();

//             if (response.ok) {

//                 // Save login information
//                 localStorage.setItem('access', data.access);
//                 localStorage.setItem('refresh', data.refresh);
//                 localStorage.setItem('role', data.role);
//                 localStorage.setItem('username', data.username);

//                 setEmail('');
//                 setPassword('');

//                 // Navigate based on user role
//                 if (data.role === 'admin') {
//                     navigate('/admindashboard', { replace: true });
//                 } else if (data.role === 'teacher') {
//                     navigate('/teacherdashboard', { replace: true });
//                 } else {
//                     setMessage('Invalid user role. Please contact administrator.');
//                 }

//             } else {
//                 setMessage(
//                     data.message ||
//                     'Invalid email or password. Please try again.'
//                 );
//             }

//         } catch (error) {
//             console.error('Login error:', error);
//             setMessage('Server connection failed. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };
// const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//         const response = await fetch('/api/login/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 email,
//                 password,
//                 role
//             })
//         });

//         const data = await response.json();

//         if (!response.ok) {
//             setError(data.message);
//             return;
//         }

//         localStorage.setItem('access', data.access);
//         localStorage.setItem('refresh', data.refresh);
//         localStorage.setItem('username', data.username);
//         localStorage.setItem('role', data.role);

//         // Navigate using verified database role
//         switch (data.role) {
//             case 'admin':
//                 navigate('/admin-dashboard', { replace: true });
//                 break;

//             case 'teacher':
//                 navigate('/teacher-dashboard', { replace: true });
//                 break;

//             default:
//                 setError('Invalid user role');
//         }

//     } catch (error) {
//         setError('Unable to connect to server');
//     }
// };

const handleLogin = async (e) => {
    e.preventDefault();

    let newErrors = {};

    // Email validation
    if (!email.trim()) {
        newErrors.email = 'Please enter email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = 'Please enter a valid email';
    }

    // Password validation
    if (!password) {
        newErrors.password = 'Please enter password';
    }

    // Role validation
    if (!role) {
        newErrors.role = 'Please select user role';
    }

    setErrors(newErrors);
    setMessage('');

    if (Object.keys(newErrors).length > 0) {
        return;
    }

    try {
        setLoading(true);

        const response = await fetch('/api/login/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email.trim(),
                password: password,
                role: role
            })
        });

        const data = await response.json();

        if (!response.ok) {
            setMessage(data.message || 'Login failed');
            return;
        }

        // Save login information
        localStorage.setItem('access', data.access);
        localStorage.setItem('refresh', data.refresh);
        localStorage.setItem('username', data.username);
        localStorage.setItem('role', data.role);

        setEmail('');
        setPassword('');

        // Navigate according to verified database role
        if (data.role === 'admin') {
    navigate('/admin-dashboard', { replace: true });
} else if (data.role === 'teacher') {
    navigate('/teacher-dashboard', { replace: true });
}
        else {
            setMessage('Invalid user role');
        }

    } catch (error) {
        console.error('Login error:', error);
        setMessage('Server connection failed. Please try again.');
    }
    finally {
        setLoading(false);
    }
};

    return (
        <div className="box">

            <form className="container" onSubmit={handleLogin}>

                <h3 style={{ color: 'red' }}>Education Survey Form</h3>

                {message && (
                    <p className="error">{message}</p>
                )}

                <br />

                {/* Email */}
                <input
                    type="email"
                    id="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setErrors({ ...errors, email: '' });
                        setMessage('');
                    }}
                />

                <div className="error-space">
                    {errors.email && (
                        <p className="error">{errors.email}</p>
                    )}
                </div>

                {/* Password */}
                <div className="password-container">

                    <input
                        type={showpassword ? "text" : "password"}
                        id="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setErrors({ ...errors, password: '' });
                            setMessage('');
                        }}
                    />

                    <span
                        className="icon"
                        onClick={() => setshowpassword(!showpassword)}
                    >
                        {showpassword ? <FaRegEye /> : <FaEyeSlash />}
                    </span>

                </div>

                <div className="error-space">
                    {errors.password && (
                        <p className="error">{errors.password}</p>
                    )}
                </div>
                {/* User Role */}
<select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    required
>
    <option value="">Select User Role</option>
    <option value="admin">Admin</option>
    <option value="teacher">Teacher</option>
</select><br></br>
<div className="error-space">
    {errors.role && (
        <p className="error">{errors.role}</p>
    )}
</div>

                <button type="submit" id="btn" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <br /><br />

                <p>
                    Don't have an account?
                    <Link to="/register" className="a">SignUp</Link>
                </p>

                <p>
                    <Link to="/forgot-password" className="a">
                        Forgot Password?
                    </Link>
                </p>

            </form>
        </div>
    );
}
