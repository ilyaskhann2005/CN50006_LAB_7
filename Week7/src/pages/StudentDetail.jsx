import { useParams, Link } from 'react-router-dom';
import { students } from '../data.js';

// useParams reads the :id from the URL, e.g. /students/2
function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <div>
        <h2>Student not found</h2>
        <Link to="/students">Back to students</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{student.name}</h2>
      <p>Course: {student.course}</p>
      <p>Email: {student.email}</p>
      <Link to="/students">Back to students</Link>
    </div>
  );
}
export default StudentDetail;
