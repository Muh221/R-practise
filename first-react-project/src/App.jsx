import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import StudentList from "./components/StudentList";
import { initialStudents } from "./data/students";
import "./App.css";

function App() {
  const [students] = useState(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStudents = students.filter((student) => {
    const q = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(q) ||
      student.course.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app">
      <Header totalCount={filteredStudents.length} />
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;