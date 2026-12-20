import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaRegEye, FaEyeSlash } from 'react-icons/fa';
import '../register/Register.css';

export default function Register() {

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const navigate = useNavigate();

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({ ...form, [name]: value });
        setErrors({ ...errors, [name]: '' });
        setMessage('');
    };

    // Form validation
    const validate = () => {
        let err = {};

        if (!form.username.trim())
            err.username = 'Please enter username';

        if (!form.email.trim())
            err.email = 'Please enter email';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
            err.email = 'Please enter valid email';

        if (!form.password)
            err.password = 'Please enter password';
        else if (form.password.length < 8)
            err.password = 'Password must contain at least 8 characters';

        if (!form.confirmPassword)
            err.confirmPassword = 'Please confirm password';
        else if (form.password !== form.confirmPassword)
            err.confirmPassword = 'Passwords do not match';

        return err;
    };

    // Register API
    
const handleSignup = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
        const response = await fetch('/api/register/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
                confirm_password: form.confirmPassword,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            alert('Registration successful! You can now log in.');

            setForm({
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            });
            navigate('/'); // Navigate to login page after successful registration

            // setTimeout(() => navigate('/'), 1500);

        } else {
            setMessage(data.message || data.detail || 'Registration failed');
        }

    } catch (error) {
        console.error('Registration error:', error);
        setMessage('Server connection failed. Please try again.');
    }
};


    return (
        <div className="register_container">
            <form className="form_container" onSubmit={handleSignup}>

                <h3 style={{ color: 'red' }}>Registration</h3>

                {message && <p className="register_error">{message}</p>}

                {/* Username and Email */}
                {['username', 'email'].map((field) => (
                    <React.Fragment key={field}>
                        <input
                            type={field === 'email' ? 'email' : 'text'}
                            name={field}
                            placeholder={field === 'email' ? 'Email' : 'Username'}
                            value={form[field]}
                            onChange={handleChange}
                        />
                        <div className="error-space">
                            {errors[field] && (
                                <p className="register_error">{errors[field]}</p>
                            )}
                        </div>
                    </React.Fragment>
                ))}

                {/* Password and Confirm Password */}
                {[
                    { name: 'password', show: showPassword, toggle: setShowPassword },
                    { name: 'confirmPassword', show: showConfirm, toggle: setShowConfirm }
                ].map((field) => (
                    <React.Fragment key={field.name}>
                        <div className="password-container">
                            <input
                                type={field.show ? 'text' : 'password'}
                                name={field.name}
                                placeholder={field.name === 'password' ? 'Password' : 'Confirm Password'}
                                value={form[field.name]}
                                onChange={handleChange}
                            />

                            <span className="icon" onClick={() => field.toggle(!field.show)}>
                                {field.show ?<FaRegEye />:<FaEyeSlash />}
                            </span>
                        </div>

                        <div className="error-space">
                            {errors[field.name] && (
                                <p className="register_error">{errors[field.name]}</p>
                            )}
                        </div>
                    </React.Fragment>
                ))}

                <button type="submit" className="btn">
                    Register
                </button>

                <br /><br />

                <p>
                    Already have an account?
                    <Link to="/" className="a">Login</Link>
                </p>

            </form>
        </div>
    );
}
