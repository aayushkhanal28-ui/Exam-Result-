import Header from "./components/Header";
import StudentInfo from "./components/StudentInfo";
import SubjectList from "./components/SubjectList";
import Result from "./components/Result";

import "./App.css";

function App() {

  const student = {
    name: "Aayush Khanal",
    rollNo: 1,
    className: 10,
    section: "A"
  };

  const subjects = [
    {
      name: "Mathematics",
      marks: 85
    },
    {
      name: "Science",
      marks: 78
    },
    {
      name: "English",
      marks: 72
    },
    {
      name: "Computer",
      marks: 90
    }
  ];

  function showResult() {
    console.log("Result button clicked");
  }

  return (
    <div className="app">

      <Header />

      <StudentInfo
        name={student.name}
        rollNo={student.rollNo}
        className={student.className}
        section={student.section}
      />

      <div className="result-container">

        <SubjectList subjects={subjects} />

        <Result
          subjects={subjects}
          onShowResult={showResult}
        />

      </div>

    </div>
  );
}

export default App;