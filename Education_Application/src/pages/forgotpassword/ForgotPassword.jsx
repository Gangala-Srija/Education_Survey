
// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import  '../forgotpassword/Forgotpassword.css';

// export default function ForgotPassword() {

//     const navigate = useNavigate();

//     const [email, setEmail] = useState('');
//     const [otp, setOtp] = useState('');
//     const [password, setPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');

//     const [step, setStep] = useState(1);
//     const [message, setMessage] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);
    
// const handleSendOTP = async (e) => {

//     if (e) e.preventDefault();

//     setError('');
//     setMessage('');

//     if (!email.trim()) {
//         setError('Please enter your email');
//         return;
//     }

//     setLoading(true);

//     try {

//         const response = await fetch('/api/send-otp/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//                 email: email.trim(),
//             }),
//         });

//         const data = await response.json();

//         if (response.ok) {

//             setMessage(data.message);
//             setStep(2);

//         } else {

//             setError(data.message || 'Unable to send OTP');

//         }

//     } catch (err) {

//         console.error('Send OTP error:', err);

//         setError(
//             'Unable to reach Django. Check Django server, port 8000 and Vite proxy.'
//         );

//     } finally {

//         setLoading(false);

//     }
// };

//     // STEP 2: VERIFY OTP

//     const handleVerifyOTP = async (e) => {

//         e.preventDefault();

//         setError('');
//         setMessage('');

//         if (!/^\d{6}$/.test(otp)) {

//             setError('Please enter a valid 6-digit OTP');
//             return;

//         }

//         setLoading(true);

//         try {

//             const response = await fetch('/api/verify-otp/', {

//                 method: 'POST',

//                 headers: {
//                     'Content-Type': 'application/json',
//                 },

//                 body: JSON.stringify({
//                     email: email.trim(),
//                     otp: otp.trim(),
//                 }),

//             });

//             const data = await response.json();

//             if (response.ok) {

//                 setMessage(data.message);
//                 setStep(3);

//             } else {

//                 setError(data.message || 'OTP verification failed');

//             }

//         } catch (err) {

//             console.error('Verify OTP error:', err);

//             setError('Cannot connect to Django server.');

//         } finally {

//             setLoading(false);

//         }

//     };


//     // STEP 3: RESET PASSWORD

//     const handleResetPassword = async (e) => {

//         e.preventDefault();

//         setError('');
//         setMessage('');

//         if (!password || !confirmPassword) {

//             setError('Please enter both passwords');
//             return;

//         }

//         if (password.length < 8) {

//             setError('Password must contain at least 8 characters');
//             return;

//         }

//         if (password !== confirmPassword) {

//             setError('Passwords do not match');
//             return;

//         }

//         setLoading(true);

//         try {

//             const response = await fetch('/api/reset-password/', {

//                 method: 'POST',

//                 headers: {
//                     'Content-Type': 'application/json',
//                 },

//                 body: JSON.stringify({
//                     email: email.trim(),
//                     otp: otp.trim(),
//                     password: password,
//                 }),

//             });

//             const data = await response.json();

//             if (response.ok) {

//                 alert('Password reset successful! Please login.');

//                 setEmail('');
//                 setOtp('');
//                 setPassword('');
//                 setConfirmPassword('');

//                 setStep(1);

//                 navigate('/');

//             } else {

//                 setError(data.message || 'Password reset failed');

//             }

//         } catch (err) {

//             console.error('Reset password error:', err);

//             setError('Cannot connect to Django server.');

//         } finally {

//             setLoading(false);

//         }

//     };


//     return (

//         <div className="forgot-container">

//             <form
//                 className="forgot-form"
//                 onSubmit={
//                     step === 1
//                         ? handleSendOTP
//                         : step === 2
//                         ? handleVerifyOTP
//                         : handleResetPassword
//                 }
//             >

//                 <h3>Forgot Password</h3>

//                 {message && (
//                     <p style={{ color: 'green' }}>
//                         {message}
//                     </p>
//                 )}

//                 {error && (
//                     <p className="error">
//                         {error}
//                     </p>
//                 )}


//                 {/* STEP 1 */}

//                 {step === 1 && (

//                     <>

//                         <p>Enter your registered email address.</p>

//                         <input
//                             type="email"
//                             placeholder="Enter Email"
//                             value={email}
//                             onChange={(e) => {
//                                 setEmail(e.target.value);
//                                 setError('');
//                                 setMessage('');
//                             }}
//                         />

//                         <button type="submit" id="btn1" disabled={loading}>
//                             {loading ? 'Sending...' : 'Send OTP'}
//                         </button>

//                     </>

//                 )}


//                 {/* STEP 2 */}

//                 {/* {step === 2 && (

//                     <>

//                         <p>Enter the OTP sent to your email.</p>

//                         <input
//                             type="text"
//                             placeholder="Enter 6 Digit OTP"
//                             value={otp}
//                             maxLength={6}
//                             onChange={(e) => {
//                                 setOtp(e.target.value.replace(/\D/g, ''));
//                                 setError('');
//                             }}
//                         />

//                         <button type="submit" id="btn" disabled={loading} style={{ marginTop: '20px' }}>
//                             {loading ? 'Verifying...' : 'Verify OTP'}
//                         </button>

//                         <button
//                             type="button"
//                             onClick={handleSendOTP}
//                             disabled={loading}
//                         >
//                             Resend OTP
//                         </button>
//                         <button
//     type="button"
//     className="resend-btn"
//     onClick={handleSendOTP}
//     disabled={loading}
// >
//     {loading ? 'Sending...' : 'Resend OTP'}
// </button>

//                     </>

//                 )} */}
//                 {/* STEP 2 */}

// {step === 2 && (
//     <>
//         <p>Enter the OTP sent to your email.</p>

//         <input
//             type="text"
//             placeholder="Enter 6 Digit OTP"
//             value={otp}
//             maxLength={6}
//             onChange={(e) => {
//                 setOtp(e.target.value.replace(/\D/g, ''));
//                 setError('');
//             }}
//         />

//         <button
//             type="submit"
//             className="verify-btn"
//             disabled={loading}
//         >
//             {loading ? 'Verifying...' : 'Verify OTP'}
//         </button>

//         <button
//             type="button"
//             className="resend-btn"
//             onClick={handleSendOTP}
//             disabled={loading}
//         >
//             {loading ? 'Sending...' : 'Resend OTP'}
//         </button>
//     </>
// )}


//                 {/* STEP 3 */}

//                 {step === 3 && (

//                     <>

//                         <p>Enter your new password.</p>

//                         <input
//                             type={showPassword ? 'text' : 'password'}
//                             placeholder="New Password"
//                             value={password}
//                             onChange={(e) => {
//                                 setPassword(e.target.value);
//                                 setError('');
//                             }}
//                         />

//                         <input
//                             type={showPassword ? 'text' : 'password'}
//                             placeholder="Confirm New Password"
//                             value={confirmPassword}
//                             onChange={(e) => {
//                                 setConfirmPassword(e.target.value);
//                                 setError('');
//                             }}
//                         />

//                         <label>
//                             <input
//                                 type="checkbox"
//                                 checked={showPassword}
//                                 onChange={(e) =>
//                                     setShowPassword(e.target.checked)
//                                 }
//                             />
//                             Show Password
//                         </label>

//                         {/* <button type="submit" id="btn" disabled={loading}>
//                             {loading ? 'Updating...' : 'Reset Password'}
//                         </button> */}
//                         <button
//     type="submit"
//     className="reset-password-btn"
//     disabled={loading}
// >
//     {loading ? 'Updating...' : 'Reset Password'}
// </button>

//                     </>

//                 )}


//                 <br /><br />

//                 <p>
//                     Remember your password?
//                     <Link to="/" className="a"> Login</Link>
//                 </p>

//             </form>

//         </div>

//     );

// }


// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import '../forgotpassword/Forgotpassword.css';

// export default function ForgotPassword() {

//     const navigate = useNavigate();

//     const [email, setEmail] = useState('');
//     const [otp, setOtp] = useState('');
//     const [password, setPassword] = useState('');
//     const [confirmPassword, setConfirmPassword] = useState('');

//     const [step, setStep] = useState(1);
//     const [message, setMessage] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [showPassword, setShowPassword] = useState(false);


//     // STEP 1: SEND OTP

//     const handleSendOTP = async (e) => {

//         e.preventDefault();

//         setError('');
//         setMessage('');

//         if (!email.trim()) {
//             setError('Please enter your email');
//             return;
//         }

//         setLoading(true);

//         try {

//             const response = await fetch('/api/send-otp/', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     email: email.trim(),
//                 }),
//             });

//             const data = await response.json();

//             if (response.ok) {

//                 setMessage(data.message || 'OTP sent successfully.');
//                 setOtp('');
//                 setStep(2);

//             } else {

//                 setError(data.message || 'Unable to send OTP');

//             }

//         } catch (err) {

//             console.error('Send OTP error:', err);

//             setError(
//                 'Unable to reach Django. Check Django server and Vite proxy.'
//             );

//         } finally {

//             setLoading(false);

//         }

//     };

// {/* STEP 2: OTP VERIFICATION */}

// {step === 2 && (

//     <div className="otp-section">

//         <p>Enter the OTP sent to your email.</p>

//         <input
//             type="text"
//             placeholder="Enter 6 Digit OTP"
//             value={otp}
//             maxLength={6}
//             onChange={(e) => {
//                 setOtp(e.target.value.replace(/\D/g, ''));
//                 setError('');
//             }}
//         />

//         {/* VERIFY OTP BUTTON */}

//         <button
//             type="submit"
//             className="verify-btn"
//             disabled={loading}
//         >
//             {loading ? 'Verifying...' : 'Verify OTP'}
//         </button>

//         {/* RESEND OTP BUTTON */}

//         <button
//             type="button"
//             className="resend-btn"
//             onClick={handleResendOTP}
//             disabled={loading}
//         >
//             {loading ? 'Sending...' : 'Resend OTP'}
//         </button>

//     </div>

// )}



//     // STEP 3: RESET PASSWORD

//     const handleResetPassword = async (e) => {

//         e.preventDefault();

//         setError('');
//         setMessage('');

//         if (!password || !confirmPassword) {

//             setError('Please enter both passwords');
//             return;

//         }

//         if (password.length < 8) {

//             setError('Password must contain at least 8 characters');
//             return;

//         }

//         if (password !== confirmPassword) {

//             setError('Passwords do not match');
//             return;

//         }

//         setLoading(true);

//         try {

//             const response = await fetch('/api/reset-password/', {

//                 method: 'POST',

//                 headers: {
//                     'Content-Type': 'application/json',
//                 },

//                 body: JSON.stringify({
//                     email: email.trim(),
//                     otp: otp.trim(),
//                     password: password,
//                 }),

//             });

//             const data = await response.json();

//             if (response.ok) {

//                 alert('Password reset successful! Please login.');

//                 setEmail('');
//                 setOtp('');
//                 setPassword('');
//                 setConfirmPassword('');
//                 setShowPassword(false);

//                 setStep(1);

//                 navigate('/');

//             } else {

//                 setError(
//                     data.message || 'Password reset failed'
//                 );

//             }

//         } catch (err) {

//             console.error('Reset password error:', err);

//             setError('Unable to reset password. Check Django server.');

//         } finally {

//             setLoading(false);

//         }

//     };


//     // FORM SUBMIT HANDLER

//     const handleSubmit = (e) => {

//         e.preventDefault();

//         if (step === 1) {

//             handleSendOTP(e);

//         } else if (step === 2) {

//             handleVerifyOTP(e);

//         } else if (step === 3) {

//             handleResetPassword(e);

//         }

//     };


//     return (

//         <div className="forgot-container">

//             <form
//                 className="forgot-form"
//                 onSubmit={handleSubmit}
//             >

//                 <h3>Forgot Password</h3>


//                 {/* SUCCESS MESSAGE */}

//                 {message && (

//                     <p className="forgot-message">
//                         {message}
//                     </p>

//                 )}


//                 {/* ERROR MESSAGE */}

//                 {error && (

//                     <p className="forgot-error">
//                         {error}
//                     </p>

//                 )}



//                 {/* STEP 1: EMAIL */}

//                 {step === 1 && (

//                     <>

//                         <p>Enter your registered email address.</p>

//                         <input
//                             type="email"
//                             placeholder="Enter Email"
//                             value={email}
//                             onChange={(e) => {
//                                 setEmail(e.target.value);
//                                 setError('');
//                                 setMessage('');
//                             }}
//                             required
//                         />

//                         <button
//                             type="submit"
//                             className="forgot-btn"
//                             disabled={loading}
//                         >

//                             {loading ? 'Sending...' : 'Send OTP'}

//                         </button>

//                     </>

//                 )}



//                 {/* STEP 2: OTP VERIFICATION */}

//                 {step === 2 && (

//                     <div className="otp-section">

//                         <p>
//                             Enter the 6-digit OTP sent to your email.
//                         </p>

//                         <input
//                             type="text"
//                             placeholder="Enter 6 Digit OTP"
//                             value={otp}
//                             maxLength={6}
//                             inputMode="numeric"
//                             autoComplete="one-time-code"
//                             onChange={(e) => {

//                                 const value = e.target.value.replace(/\D/g, '');

//                                 setOtp(value);
//                                 setError('');
//                                 setMessage('');

//                             }}
//                             required
//                         />


//                         {/* VERIFY BUTTON */}

//                         <button
//                             type="submit"
//                             className="verify-btn"
//                             disabled={loading || otp.length !== 6}
//                         >

//                             {loading ? 'Verifying...' : 'Verify OTP'}

//                         </button>


//                         {/* RESEND BUTTON */}

//                         <button
//                             type="button"
//                             className="resend-btn"
//                             onClick={handleResendOTP}
//                             disabled={loading}
//                         >

//                             {loading ? 'Sending...' : 'Resend OTP'}

//                         </button>

//                     </div>

//                 )}



//                 {/* STEP 3: RESET PASSWORD */}

//                 {step === 3 && (

//                     <div className="reset-section">

//                         <p>Enter your new password.</p>

//                         <input
//                             type={showPassword ? 'text' : 'password'}
//                             placeholder="New Password"
//                             value={password}
//                             onChange={(e) => {
//                                 setPassword(e.target.value);
//                                 setError('');
//                             }}
//                             required
//                         />

//                         <input
//                             type={showPassword ? 'text' : 'password'}
//                             placeholder="Confirm New Password"
//                             value={confirmPassword}
//                             onChange={(e) => {
//                                 setConfirmPassword(e.target.value);
//                                 setError('');
//                             }}
//                             required
//                         />


//                         {/* SHOW PASSWORD */}

//                         <label className="show-password">

//                             <input
//                                 type="checkbox"
//                                 checked={showPassword}
//                                 onChange={(e) =>
//                                     setShowPassword(e.target.checked)
//                                 }
//                             />

//                             Show Password

//                         </label>


//                         {/* RESET PASSWORD BUTTON */}

//                         <button
//                             type="submit"
//                             className="reset-password-btn"
//                             disabled={loading}
//                         >

//                             {loading ? 'Updating...' : 'Reset Password'}

//                         </button>

//                     </div>

//                 )}



//                 {/* LOGIN LINK */}

//                 <p className="login-link">

//                     Remember your password?

//                     <Link to="/" className="a">
//                         {' '}Login
//                     </Link>

//                 </p>

//             </form>

//         </div>

//     );

// }


import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../forgotpassword/Forgotpassword.css';

export default function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [step, setStep] = useState(1);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);


    // SEND OTP API

    const sendOTPRequest = async () => {

        setError('');
        setMessage('');

        if (!email.trim()) {
            setError('Please enter your email');
            return;
        }

        setLoading(true);

        try {

            const response = await fetch('/api/send-otp/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email.trim(),
                }),
            });

            const data = await response.json();

            if (response.ok) {

                setMessage(data.message || 'OTP sent successfully. Check your email.');
                setOtp('');
                setStep(2);

            } else {

                setError(data.message || 'Unable to send OTP');

            }

        } catch (err) {

            console.error('Send OTP error:', err);
            setError('Unable to connect to Django server.');

        } finally {

            setLoading(false);

        }

    };


    // STEP 1: SEND OTP

    const handleSendOTP = (e) => {

        e.preventDefault();
        sendOTPRequest();

    };


    // RESEND OTP

    const handleResendOTP = () => {

        sendOTPRequest();

    };


    // STEP 2: VERIFY OTP

    const handleVerifyOTP = async (e) => {

        e.preventDefault();

        setError('');
        setMessage('');

        if (!/^\d{6}$/.test(otp)) {

            setError('Please enter a valid 6-digit OTP');
            return;

        }

        setLoading(true);

        try {

            const response = await fetch('/api/verify-otp/', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify({
                    email: email.trim(),
                    otp: otp.trim(),
                }),

            });

            const data = await response.json();

            if (response.ok && data.success !== false) {

                setMessage(data.message || 'OTP verified successfully.');

                // Move to Step 3
                setStep(3);

            } else {

                setError(data.message || 'Invalid OTP. Please try again.');

            }

        } catch (err) {

            console.error('Verify OTP error:', err);
            setError('Unable to verify OTP. Check Django server.');

        } finally {

            setLoading(false);

        }

    };


    // STEP 3: RESET PASSWORD

    const handleResetPassword = async (e) => {

        e.preventDefault();

        setError('');
        setMessage('');

        if (!password || !confirmPassword) {

            setError('Please enter both passwords');
            return;

        }

        if (password.length < 8) {

            setError('Password must contain at least 8 characters');
            return;

        }

        if (password !== confirmPassword) {

            setError('Passwords do not match');
            return;

        }

        setLoading(true);

        try {

            const response = await fetch('/api/reset-password/', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json',
                },

                body: JSON.stringify({
                    email: email.trim(),
                    otp: otp.trim(),
                    password: password,
                }),

            });

            const data = await response.json();

            if (response.ok) {

                alert('Password reset successful! Please login.');

                setEmail('');
                setOtp('');
                setPassword('');
                setConfirmPassword('');
                setShowPassword(false);

                setStep(1);

                navigate('/');

            } else {

                setError(data.message || 'Password reset failed');

            }

        } catch (err) {

            console.error('Reset password error:', err);
            setError('Unable to reset password. Check Django server.');

        } finally {

            setLoading(false);

        }

    };


    // FORM SUBMIT

    const handleSubmit = (e) => {

        if (step === 1) {

            handleSendOTP(e);

        } else if (step === 2) {

            handleVerifyOTP(e);

        } else if (step === 3) {

            handleResetPassword(e);

        }

    };


    return (

        <div className="forgot-container">

            <form
                className="forgot-form"
                onSubmit={handleSubmit}
            >

                <h3>Forgot Password</h3>


                {/* SUCCESS MESSAGE */}

                {message && (

                    <p className="forgot-message">
                        {message}
                    </p>

                )}


                {/* ERROR MESSAGE */}

                {error && (

                    <p className="forgot-error">
                        {error}
                    </p>

                )}


                {/* STEP 1: EMAIL */}

                {step === 1 && (

                    <>

                        <p>Enter your registered email address.</p>

                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError('');
                                setMessage('');
                            }}
                            required
                        />

                        <button
                            type="submit"
                            className="forgot-btn"
                            disabled={loading}
                        >
                            {loading ? 'Sending...' : 'Send OTP'}
                        </button>

                    </>

                )}


                {/* STEP 2: OTP VERIFICATION */}

                {step === 2 && (

                    <div className="otp-section">

                        <p>Enter the OTP sent to your email.</p>

                        <input
                            type="text"
                            placeholder="Enter 6 Digit OTP"
                            value={otp}
                            maxLength={6}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            onChange={(e) => {

                                setOtp(
                                    e.target.value.replace(/\D/g, '')
                                );

                                setError('');
                                setMessage('');

                            }}
                        />


                        {/* VERIFY OTP BUTTON */}

                        <button
                            type="submit"
                            className="verify-btn"
                            disabled={loading || otp.length !== 6}
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>


                        {/* RESEND OTP BUTTON */}

                        <button
                            type="button"
                            className="resend-btn"
                            onClick={handleResendOTP}
                            disabled={loading}
                        >
                            {loading ? 'Sending...' : 'Resend OTP'}
                        </button>

                    </div>

                )}


                {/* STEP 3: RESET PASSWORD */}

                {step === 3 && (

                    <div className="reset-section">

                        <p>Enter your new password.</p>

                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="New Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError('');
                            }}
                            required
                        />

                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                setError('');
                            }}
                            required
                        />

                        <label className="show-password">

                            <input
                                type="checkbox"
                                checked={showPassword}
                                onChange={(e) =>
                                    setShowPassword(e.target.checked)
                                }
                            />

                            Show Password

                        </label>


                        {/* RESET PASSWORD BUTTON */}

                        <button
                            type="submit"
                            className="reset-password-btn"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Reset Password'}
                        </button>

                    </div>

                )}


                {/* LOGIN LINK */}

                <p className="login-link">

                    Remember your password?

                    <Link to="/" className="a">
                        {' '}Login
                    </Link>

                </p>

            </form>

        </div>

    );

}
