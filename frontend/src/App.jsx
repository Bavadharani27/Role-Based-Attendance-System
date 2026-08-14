import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/student/StudentDashboard";
import StudentProfile from "./pages/student/StudentProfile";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentHistory from "./pages/student/StudentHistory";

import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherProfile from "./pages/teacher/TeacherProfile";
import TeacherAttendance from "./pages/teacher/TeacherAttendance";
import TeacherHistory from "./pages/teacher/TeacherHistory";
import AllStudentsHistory from "./pages/teacher/AllStudentsHistory";

import HMDashboard from "./pages/hm/HMDashboard";
import HMProfile from "./pages/hm/HMProfile";
import StudentAttendanceReport from "./pages/hm/StudentAttendanceReport";
import TeacherAttendanceReport from "./pages/hm/TeacherAttendanceReport";

import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <ProtectedRoute role="student">
              <StudentProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/attendance"
          element={
            <ProtectedRoute role="student">
              <StudentAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/history"
          element={
            <ProtectedRoute role="student">
              <StudentHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/profile"
          element={
            <ProtectedRoute role="teacher">
              <TeacherProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/attendance"
          element={
            <ProtectedRoute role="teacher">
              <TeacherAttendance />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/history"
          element={
            <ProtectedRoute role="teacher">
              <TeacherHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher/students"
          element={
            <ProtectedRoute role="teacher">
              <AllStudentsHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hm"
          element={
            <ProtectedRoute role="hm">
              <HMDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hm/profile"
          element={
            <ProtectedRoute role="hm">
              <HMProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hm/students"
          element={
            <ProtectedRoute role="hm">
              <StudentAttendanceReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hm/teachers"
          element={
            <ProtectedRoute role="hm">
              <TeacherAttendanceReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Login />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default App;