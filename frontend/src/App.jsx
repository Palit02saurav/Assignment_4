import { Routes, Route } from "react-router-dom";
import Login from "./pages/login/login";
import Home from "./pages/Home";
import AddCourse from "./pages/AddCourse";
import Course from "./pages/Courses";
import EditCourse from "./pages/EditCourse";
import Imported from "./pages/Imported";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/add-course" element={<AddCourse />} />
      <Route path="/courses" element={<Course />} />
      <Route path="/edit-course/:id" element={<EditCourse />} />
      <Route path="/imported-data" element={<Imported />} />
    </Routes>
  );
}

export default App;