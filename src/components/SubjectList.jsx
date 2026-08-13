import Subject from "./Subject";

const SubjectList = ({ subjects }) => {
  return (
    <div className="card">

      <div className="card-header">
        <span>📖</span>
        <h2>Subject List</h2>
      </div>

      <div className="subject-content">

        <div className="subject-table">

          <div className="table-header">
            <div>Subject</div>
            <div>Marks</div>
            <div>Grade</div>
          </div>

          {subjects.map((subject, index) => (
            <Subject
              key={index}
              name={subject.name}
              marks={subject.marks}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default SubjectList;