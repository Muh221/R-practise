function StudentCard({ student }) {
  return (
    <div className="card">
      <img src={student.avatar} alt={student.name} className="avatar" />
      <span className="student-id">{student.id}</span>
      <h2>{student.name}</h2>
      <p className="course">{student.course}</p>
      <a href={`mailto:${student.email}`} className="email">
        {student.email}
      </a>
    </div>
  );
}

export default StudentCard;