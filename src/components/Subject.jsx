const Subject = ({ name, marks }) => {

  let grade;

  if (marks >= 90) {
    grade = "A+";
  } else if (marks >= 80) {
    grade = "A";
  } else if (marks >= 70) {
    grade = "B+";
  } else if (marks >= 60) {
    grade = "B";
  } else if (marks >= 50) {
    grade = "C+";
  } else if (marks >= 40) {
    grade = "C";
  } else {
    grade = "F";
  }

  return (
    <div className="subject-row">

      <div>{name}</div>

      <div>{marks}</div>

      <div>
        <span className={`grade grade-${grade.replace("+", "plus")}`}>
          {grade}
        </span>
      </div>

    </div>
  );
};

export default Subject;
