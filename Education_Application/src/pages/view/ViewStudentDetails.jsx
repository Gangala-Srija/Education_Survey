// import React, { useState, useEffect } from 'react';
// import Navigation from '../../components/Navigation';
// import { useLocation } from 'react-router-dom';
// import { apiFetch } from '../../utils/api';

// export default function ViewStudentDetails() {
//     const [students, setStudents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const location = useLocation();
//     const dashboardPath =
//         location.state?.dashboardPath || '/admin-dashboard';
//     useEffect(() => {
//         fetchStudents();
//     }, []);

//     const fetchStudents = async () => {
//         try {
//             const token = localStorage.getItem('access');

//             if (!token) {
//                 setError('Please login first.');
//                 return;
//             }

//             const response = await fetch('/api/students/', {
//                 method: 'GET',
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     'Content-Type': 'application/json'
//                 }
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setStudents(data);
//             } else {
//                 setError(data.detail || 'Failed to load student details.');
//             }
//         } catch (error) {
//             console.error(error);
//             setError('Unable to connect to server.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <>
//             <Navigation dashboardPath={dashboardPath} />

//             <div className="container mt-5">
//                 <div className="card shadow">
//                     <div className="card-header text-center text-danger">
//                         <h3>View Student Details</h3>
//                     </div>

//                     <div className="card-body">
//                         {loading && (
//                             <p className="text-center">
//                                 Loading student details...
//                             </p>
//                         )}

//                         {error && (
//                             <div className="alert alert-danger">{error}</div>
//                         )}

//                         {!loading && !error && students.length === 0 && (
//                             <div className="alert alert-info text-center">
//                                 No student details available.
//                             </div>
//                         )}

//                         {!loading && !error && students.length > 0 && (
//                             <div className="table-responsive">
//                                 <table className="table table-bordered table-striped table-hover text-center align-middle">
//                                     <thead className="table-danger">
//                                         <tr>
//                                             <th>S.No</th>
//                                             <th>Student Name</th>
//                                             <th>Father Name</th>
//                                             <th>Contact Number</th>
//                                             <th>School Name</th>
//                                             <th>Address</th>
//                                             <th>Present Class</th>
//                                         </tr>
//                                     </thead>

//                                     <tbody>
//                                         {students.map((student, index) => (
//                                             <tr key={student.id}>
//                                                 <td>{index + 1}</td>
//                                                 <td>{student.studentname}</td>
//                                                 <td>{student.fathername}</td>
//                                                 <td>{student.contactnumber}</td>
//                                                 <td>{student.schoolname}</td>
//                                                 <td>{student.address}</td>
//                                                 <td>{student.presentclass}</td>
//                                             </tr>
//                                         ))}
//                                     </tbody>
//                                 </table>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }


import React, { useState, useEffect, useCallback } from 'react';
import Navigation from '../../components/Navigation';
import { useLocation } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

export default function ViewStudentDetails() {

    const location = useLocation();

    // Navigate to the correct dashboard
    const dashboardPath =
        location.state?.dashboardPath ||
        (localStorage.getItem('role') === 'teacher'
            ? '/teacher-dashboard'
            : '/admin-dashboard');

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch student details
    const fetchStudents = useCallback(async () => {

        setLoading(true);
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

                setStudents(Array.isArray(data) ? data : []);

            } else {

                setError(
                    data.detail || 'Failed to load student details.'
                );

            }

        } catch (err) {

            console.error('Fetch student error:', err);

            setError('Unable to connect to server.');

        } finally {

            setLoading(false);

        }

    }, []);

    // Fetch details when page loads
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    return (

        <>

            <Navigation dashboardPath={dashboardPath} />

            <div className="container mt-5 mb-5">

                <div className="card shadow">

                    <div className="card-header text-center text-danger">

                        <h3>View Student Details</h3>

                    </div>

                    <div className="card-body">

                        {/* Loading */}
                        {loading && (

                            <p className="text-center">
                                Loading student details...
                            </p>

                        )}

                        {/* Error */}
                        {error && (

                            <div className="alert alert-danger">
                                {error}
                            </div>

                        )}

                        {/* No students */}
                        {!loading && !error && students.length === 0 && (

                            <div className="alert alert-info text-center">
                                No student details available.
                            </div>

                        )}

                        {/* Student table */}
                        {!loading && !error && students.length > 0 && (

                            <div className="table-responsive">

                                <table className="table table-bordered table-striped table-hover text-center align-middle">

                                    <thead className="table-danger">

                                        <tr>

                                            <th className="text-success">S.No</th>
                                            <th className="text-success">Student Name</th>
                                            <th className="text-success">Father Name</th>
                                            <th className="text-success">Contact Number</th>
                                            <th className="text-success">School Name</th>
                                            <th className="text-success">Address</th>
                                            <th className="text-success">Present Class</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {students.map((student, index) => (

                                            <tr key={student.id}>

                                                <td>{index + 1}</td>

                                                <td>{student.studentname}</td>

                                                <td>{student.fathername}</td>

                                                <td>{student.contactnumber}</td>

                                                <td>{student.schoolname}</td>

                                                <td>{student.address}</td>

                                                <td>{student.presentclass}</td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                </div>

            </div>

        </>

    );

}

