const Result = ({ subjects, onShowResult }) => {

  const marks = subjects.map((subject) => subject.marks);

  const total = marks.reduce((sum, mark) => sum + mark, 0);

  const average = total / marks.length;

  const highest = Math.max(...marks);

  const lowest = Math.min(...marks);

  let result;

  if (average >= 40) {
    result = "Pass";
  } else {
    result = "Fail";
  }

  let grade;

  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B+";
  } else if (average >= 60) {
    grade = "B";
  } else if (average >= 50) {
    grade = "C+";
  } else if (average >= 40) {
    grade = "C";
  } else {
    grade = "F";
  }

  return (
    <div className="card">

      <div className="card-header">
        <span>📊</span>
        <h2>Result Summary</h2>
      </div>

      <div className="result-content">

        <div className="summary-box">

          <div className="summary-row">
            <span className="summary-icon">Σ</span>
            <span>Total Marks</span>
            <strong>{total}</strong>
          </div>

          <div className="summary-row">
            <span className="summary-icon">X̄</span>
            <span>Average</span>
            <strong>{average.toFixed(2)}%</strong>
          </div>

          <div className="summary-row">
            <span className="summary-icon">🏆</span>
            <span>Highest Marks</span>
            <strong>{highest}</strong>
          </div>

          <div className="summary-row">
            <span className="summary-icon">↓</span>
            <span>Lowest Marks</span>
            <strong>{lowest}</strong>
          </div>

        </div>


        <div className="pass-box">

          <span className="trophy">🏆</span>

          <strong>Result:</strong>

          <span className={`result-badge ${result === "Pass" ? "pass" : "fail"}`}>
            {result}
          </span>

        </div>


        <div className="overall-grade">

          <span className="star">★</span>

          <strong>Grade:</strong>

          <span className="grade-big">
            {grade}
          </span>

          <small>
            (Excellent Performance)
          </small>

        </div>


        <button
          className="show-result-btn"
          onClick={onShowResult}
        >
          👁️ &nbsp; Show Result
        </button>

      </div>

    </div>
  );
};

export default Result;
