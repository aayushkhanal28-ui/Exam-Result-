const StudentInfo = ({ name, rollNo, className, section }) => {
  return (
    <div className="student-info">

      <div className="student-icon">
        👤
      </div>

      <div className="student-details">

        <h2>Student Information</h2>

        <div className="student-grid">

          <div>
            <strong>Name:</strong>
            <span>{name}</span>
          </div>

          <div>
            <strong>Class:</strong>
            <span>{className}</span>
          </div>

          <div>
            <strong>Roll No:</strong>
            <span>{rollNo}</span>
          </div>

          <div>
            <strong>Section:</strong>
            <span>{section}</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default StudentInfo;