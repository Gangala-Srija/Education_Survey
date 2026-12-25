// import React,{ useState, useEffect } from 'react'
// import Navigation from '../../components/Navigation'
// import { useLocation } from 'react-router-dom'
// import { apiFetch } from '../../utils/api';
// export default function EditStudentDetails() {
//   const location = useLocation();
//   const dashboardPath = location.state?.dashboardPath || '/admin-dashboard';
//    const [students, setStudents] = useState([]);
//     const [selectedId, setSelectedId] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [message, setMessage] = useState('');

//     const [formData, setFormData] = useState({
//         studentname: '',
//         fathername: '',
//         contactnumber: '',
//         schoolname: '',
//         address: '',
//         presentclass: ''
//     });

//     const token = localStorage.getItem('access');

//     useEffect(() => {
//         fetchStudents();
//     }, []);

//     // Fetch student details
//     const fetchStudents = async () => {
//         try {
//             const response = await fetch('/api/students/', {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setStudents(data);
//             } else {
//                 setError(data.detail || 'Unable to fetch students.');
//             }

//         } catch (err) {
//             setError('Server connection failed.');
//         }
//     };

//     // Select student
//     const handleSelect = (e) => {
//         const id = e.target.value;

//         setSelectedId(id);
//         setMessage('');
//         setError('');

//         const student = students.find(
//             (item) => String(item.id) === id
//         );

//         if (student) {
//             setFormData({
//                 studentname: student.studentname || '',
//                 fathername: student.fathername || '',
//                 contactnumber: student.contactnumber || '',
//                 schoolname: student.schoolname || '',
//                 address: student.address || '',
//                 presentclass: student.presentclass || ''
//             });
//         } else {
//             setFormData({
//                 studentname: '',
//                 fathername: '',
//                 contactnumber: '',
//                 schoolname: '',
//                 address: '',
//                 presentclass: ''
//             });
//         }
//     };

//     // Handle input changes
//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     // Update student
//     const handleUpdate = async (e) => {
//         e.preventDefault();

//         setLoading(true);
//         setError('');
//         setMessage('');

//         try {
//             const response = await fetch(
//                 `/api/students/${selectedId}/`,
//                 {
//                     method: 'PUT',
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         'Content-Type': 'application/json'
//                     },
//                     body: JSON.stringify(formData)
//                 }
//             );

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('Student details updated successfully!');

//                 await fetchStudents();
//                 setSelectedId('');

//             } else {
//                 setError(
//                     data.detail || JSON.stringify(data)
//                 );
//             }

//         } catch (err) {
//             setError('Unable to update student details.');
//         } finally {
//             setLoading(false);
//         }
//     };


//   return (
//     <div>
//       <Navigation dashboardPath={dashboardPath}/>
//       <div className="container mt-5 w-50">

//                 <div className="card shadow">

//                     <div className="card-header text-center text-danger">
//                         <h3>Edit Student Details</h3>
//                     </div>

//                     <div className="card-body">

//                         {message && (
//                             <div className="alert alert-success">
//                                 {message}
//                             </div>
//                         )}

//                         {error && (
//                             <div className="alert alert-danger">
//                                 {error}
//                             </div>
//                         )}

//                         <div className="mb-3">

//                             <label className="form-label">
//                                 Select Student
//                             </label>

//                             <select
//                                 className="form-select"
//                                 value={selectedId}
//                                 onChange={handleSelect}
//                             >

//                                 <option value="">
//                                     Select Student
//                                 </option>

//                                 {students.map((student) => (
//                                     <option
//                                         key={student.id}
//                                         value={student.id}
//                                     >
//                                         {student.studentname}
//                                     </option>
//                                 ))}

//                             </select>

//                         </div>

//                         {selectedId && (

//                             <form onSubmit={handleUpdate}>

//                                 <div className="mb-3">
                              
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="studentname"
//                                         value={formData.studentname}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <div className="mb-3">
                                    
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="fathername"
//                                         value={formData.fathername}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <div className="mb-3">
                                    
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="contactnumber"
//                                         value={formData.contactnumber}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <div className="mb-3">
                                    
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="schoolname"
//                                         value={formData.schoolname}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <div className="mb-3">
                                  
//                                     <textarea
//                                         className="form-control"
//                                         name="address"
//                                         value={formData.address}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <div className="mb-3">
                                    
//                                     <input
//                                         type="text"
//                                         className="form-control"
//                                         name="presentclass"
//                                         value={formData.presentclass}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                 </div>

//                                 <button
//                                     type="submit"
//                                     className="btn btn-danger w-100"
//                                     disabled={loading}
//                                 >
//                                     {loading
//                                         ? 'Updating...'
//                                         : 'Update Student'}
//                                 </button>

//                             </form>

//                         )}

//                     </div>
//                 </div>
//             </div>
//     </div>
//   )
// }


import React, { useState, useEffect, useCallback } from 'react';
import Navigation from '../../components/Navigation';
import { useLocation } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

export default function EditStudentDetails() {

    const location = useLocation();

    // Redirect to the correct dashboard based on logged-in role
    const dashboardPath =
        location.state?.dashboardPath ||
        (localStorage.getItem('role') === 'teacher'
            ? '/teacher-dashboard'
            : '/admin-dashboard');

    const [students, setStudents] = useState([]);
    const [selectedId, setSelectedId] = useState('');

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        studentname: '',
        fathername: '',
        contactnumber: '',
        schoolname: '',
        address: '',
        presentclass: ''
    });

    // Fetch students using automatic JWT refresh
    const fetchStudents = useCallback(async () => {

        setFetching(true);
        setError('');

        try {

            const response = await apiFetch('/api/students/', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (response.ok) {
                setStudents(data);
            } else {
                setError(
                    data.detail || 'Unable to fetch student details.'
                );
            }

        } catch (err) {

            console.error('Fetch students error:', err);
            setError('Server connection failed.');

        } finally {
            setFetching(false);
        }

    }, []);

    // Load students when page opens
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // Reset form
    const resetForm = () => {

        setFormData({
            studentname: '',
            fathername: '',
            contactnumber: '',
            schoolname: '',
            address: '',
            presentclass: ''
        });

    };

    // Select student
    const handleSelect = (e) => {

        const id = e.target.value;

        setSelectedId(id);
        setMessage('');
        setError('');

        const student = students.find(
            (item) => String(item.id) === id
        );

        if (student) {

            setFormData({
                studentname: student.studentname || '',
                fathername: student.fathername || '',
                contactnumber: student.contactnumber || '',
                schoolname: student.schoolname || '',
                address: student.address || '',
                presentclass: student.presentclass || ''
            });

        } else {

            resetForm();

        }

    };

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };

    // Update student details
    const handleUpdate = async (e) => {

        e.preventDefault();

        if (!selectedId) {
            setError('Please select a student.');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');

        try {

            const response = await apiFetch(
                `/api/students/${selectedId}/`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            );

            const data = await response.json();

            if (response.ok) {

                setMessage(
                    'Student details updated successfully!'
                );

                await fetchStudents();

                setSelectedId('');
                resetForm();

            } else {

                setError(
                    data.detail || JSON.stringify(data)
                );

            }

        } catch (err) {

            console.error('Update student error:', err);
            setError('Unable to update student details.');

        } finally {

            setLoading(false);

        }

    };

    return (

        <div>

            <Navigation dashboardPath={dashboardPath} />

            <div className="container mt-5 mb-5" style={{ maxWidth: '650px' }}>

                <div className="card shadow">

                    <div className="card-header text-center text-danger">

                        <h3>Edit Student Details</h3>

                    </div>

                    <div className="card-body">

                        {/* Success message */}
                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}

                        {/* Error message */}
                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {/* Select student */}
                        <div className="mb-3">

                            <label className="form-label">
                                Select Student
                            </label>

                            <select
                                className="form-select"
                                value={selectedId}
                                onChange={handleSelect}
                                disabled={fetching || loading}
                                required
                            >

                                <option value="">
                                    Select Student
                                </option>

                                {students.map((student) => (

                                    <option
                                        key={student.id}
                                        value={student.id}
                                    >
                                        {student.studentname}
                                    </option>

                                ))}

                            </select>

                            {fetching && (
                                <small className="text-muted">
                                    Loading student details...
                                </small>
                            )}

                            {!fetching && students.length === 0 && !error && (
                                <small className="text-muted">
                                    No student records found.
                                </small>
                            )}

                        </div>

                        {/* Edit form */}
                        {selectedId && (

                            <form onSubmit={handleUpdate}>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="studentname"
                                        value={formData.studentname}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="fathername"
                                        value={formData.fathername}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="contactnumber"
                                        value={formData.contactnumber}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="schoolname"
                                        value={formData.schoolname}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <textarea
                                        className="form-control"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="presentclass"
                                        value={formData.presentclass}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-danger w-100"
                                    disabled={loading}
                                >

                                    {loading
                                        ? 'Updating...'
                                        : 'Update Student'}

                                </button>

                            </form>

                        )}

                    </div>

                </div>

            </div>

        </div>

    );

}

