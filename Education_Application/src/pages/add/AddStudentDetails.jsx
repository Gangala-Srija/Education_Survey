// import React from 'react'
// import Navigation from '../../components/Navigation'
// import StudentForm from '../../components/StudentForm'

// export default function AddStudentDetails() {
//   return (
//     <div>
//       <Navigation/>
//       <StudentForm/>
//     </div>
//   )
// }
import React from 'react';
import Navigation from '../../components/Navigation';
import StudentForm from '../../components/StudentForm';
import { useLocation } from 'react-router-dom';

export default function AddStudentDetails() {

  const location = useLocation();

  const dashboardPath =
    location.state?.dashboardPath || '/admin-dashboard';

  return (
    <div>
      <Navigation dashboardPath={dashboardPath} />
      <StudentForm />
    </div>
  );
}

