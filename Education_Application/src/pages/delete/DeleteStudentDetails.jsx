import React, { useState, useEffect, useCallback } from 'react';
import Navigation from '../../components/Navigation';
import { useLocation } from 'react-router-dom';
import { apiFetch } from '../../utils/api';

export default function DeleteStudentDetails() {

    const location = useLocation();

    // Navigate to the correct dashboard
    const dashboardPath =
        location.state?.dashboardPath ||
        (localStorage.getItem('role') === 'teacher'
            ? '/teacher-dashboard'
            : '/admin-dashboard');

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Fetch students using automatic JWT refresh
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
                    data.detail || 'Unable to fetch students.'
                );

            }

        } catch (err) {

            console.error('Fetch students error:', err);
            setError('Server connection failed.');

        } finally {

            setLoading(false);

        }

    }, []);

    // Fetch students when page loads
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // Delete student
    const handleDelete = async (id, studentName) => {

        const confirmDelete = window.confirm(
            `Are you sure you want to delete ${studentName}'s details?`
        );

        if (!confirmDelete) {
            return;
        }

        setDeletingId(id);
        setError('');
        setMessage('');

        try {

            const response = await apiFetch(
                `/api/students/${id}/`,
                {
                    method: 'DELETE'
                }
            );

            const data = await response.json();

            if (response.ok) {

                setMessage(
                    data.message || 'Student deleted successfully!'
                );

                setStudents((previousStudents) =>
                    previousStudents.filter(
                        (student) => student.id !== id
                    )
                );

            } else {

                setError(
                    data.detail || 'Unable to delete student.'
                );

            }

        } catch (err) {

            console.error('Delete student error:', err);
            setError('Server connection failed.');

        } finally {

            setDeletingId(null);

        }

    };

    return (

        <>

            <Navigation dashboardPath={dashboardPath} />

            <div className="container mt-5 mb-5 ">

                <div className="card shadow">

                    <div className="card-header text-center text-danger">

                        <h3>Delete Student Details</h3>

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

                        {/* Loading */}
                        {loading && (

                            <p className="text-center">
                                Loading students...
                            </p>

                        )}

                        {/* No student records */}
                        {!loading && students.length === 0 && !error && (

                            <div className="alert alert-info text-center">
                                No student details available.
                            </div>

                        )}

                        {/* Student table */}
                        {!loading && students.length > 0 && (

                            <div className="table-responsive">

                                <table className="table table-bordered table-striped table-hover text-center align-middle">

                                    <thead className="table-danger">

                                        <tr >

                                            <th className="text-success">S.No</th>
                                            <th className="text-success">Student Name</th>
                                            <th className="text-success">Father Name</th>
                                            <th className="text-success">Contact Number</th>
                                            <th className="text-success">School Name</th>
                                            <th className="text-success">Present Class</th>
                                            <th className="text-success">Action</th>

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

                                                <td>{student.presentclass}</td>

                                                <td>

                                                    <button
                                                        className="btn btn-danger btn-sm w-100"
                                                        onClick={() =>
                                                            handleDelete(
                                                                student.id,
                                                                student.studentname
                                                            )
                                                        }
                                                        disabled={deletingId !== null}
                                                    >

                                                        {deletingId === student.id
                                                            ? 'Deleting...'
                                                            : 'Delete'}

                                                    </button>

                                                </td>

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
