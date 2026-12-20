
import React, { useState } from 'react';

export default function StudentForm() {

    const [student, setStudent] = useState({
        studentname: '',
        fathername: '',
        address: '',
        contactnumber: '',
        schoolname: '',
        presentclass: ''
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem('access');

            if (!token) {
                alert('Please login first. Authentication token not found.');
                return;
            }

            const response = await fetch('/api/students/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(student)  // Corrected: student, not formData
            });

            const data = await response.json();

            if (response.ok) {
                alert('Student details submitted successfully!');

                setStudent({
                    studentname: '',
                    fathername: '',
                    address: '',
                    contactnumber: '',
                    schoolname: '',
                    presentclass: ''
                });

            } else {
                console.error('Backend error:', data);
                alert(data.detail || JSON.stringify(data));
            }

        } catch (error) {
            console.error('Student submission error:', error);
            alert('Unable to connect to server. Check the browser console.');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">

                    <div className="card shadow">
                        <div className="card-header  text-danger text-center">
                            <h3>Student Registration Form</h3>
                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    {/* <label className="form-label">Student Name</label> */}
                                    <input
                                        type="text"
                                        name="studentname"
                                        className="form-control"
                                        value={student.studentname}
                                        onChange={handleChange}
                                        placeholder="Enter student name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    {/* <label className="form-label">Father Name</label> */}
                                    <input
                                        type="text"
                                        name="fathername"
                                        className="form-control"
                                        value={student.fathername}
                                        onChange={handleChange}
                                        placeholder="Enter father name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    {/* <label className="form-label">Contact Number</label> */}
                                    <input
                                        type="tel"
                                        name="contactnumber"
                                        className="form-control"
                                        value={student.contactnumber}
                                        onChange={handleChange}
                                        placeholder="Enter contact number"
                                        pattern="[0-9]{10}"
                                        maxLength="10"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    {/* <label className="form-label">Present School Name</label> */}
                                    <input
                                        type="text"
                                        name="schoolname"
                                        className="form-control"
                                        value={student.schoolname}
                                        onChange={handleChange}
                                        placeholder="Enter school name"
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    {/* <label className="form-label">Address</label> */}
                                    <textarea
                                        name="address"
                                        className="form-control"
                                        value={student.address}
                                        onChange={handleChange}
                                        placeholder="Enter address"
                                        rows="3"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    {/* <label className="form-label">Present Class</label> */}
                                    <select
                                        name="presentclass"
                                        className="form-select"
                                        value={student.presentclass}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Class</option>
                                        <option value="1">1st Class</option>
                                        <option value="2">2nd Class</option>
                                        <option value="3">3rd Class</option>
                                        <option value="4">4th Class</option>
                                        <option value="5">5th Class</option>
                                        <option value="6">6th Class</option>
                                        <option value="7">7th Class</option>
                                        <option value="8">8th Class</option>
                                        <option value="9">9th Class</option>
                                        <option value="10">10th Class</option>
                                    </select>
                                </div>

                                <div className="d-grid">
                                    <button
                                        type="submit"
                                        className="btn btn-danger"
                                    >
                                        Submit
                                    </button>
                                </div>

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
