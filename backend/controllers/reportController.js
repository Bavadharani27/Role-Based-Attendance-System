import StudentAttendance from "../models/StudentAttendance.js";
import TeacherAttendance from "../models/TeacherAttendance.js";
import User from "../models/User.js";

const getStudentReport = async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select(
      "name email profileImage"
    );

    const report = [];

    for (const student of students) {
      const attendance = await StudentAttendance.find({
        student: student._id
      });

      const totalDays = attendance.length;
      const presentDays = attendance.filter(
        item => item.status === "Present"
      ).length;

      const absentDays = attendance.filter(
        item => item.status === "Absent"
      ).length;

      const percentage =
        totalDays === 0
          ? 0
          : ((presentDays / totalDays) * 100).toFixed(2);

      report.push({
        student: student._id,
        name: student.name,
        email: student.email,
        profileImage: student.profileImage,
        totalDays,
        presentDays,
        absentDays,
        percentage
      });
    }

    res.status(200).json({
      success: true,
      count: report.length,
      report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getTeacherReport = async (req, res) => {
  try {
    const teachers = await User.find({ role: "teacher" }).select(
      "name email profileImage"
    );

    const report = [];

    for (const teacher of teachers) {
      const attendance = await TeacherAttendance.find({
        teacher: teacher._id
      });

      const totalDays = attendance.length;
      const presentDays = attendance.filter(
        item => item.status === "Present"
      ).length;

      const absentDays = attendance.filter(
        item => item.status === "Absent"
      ).length;

      const percentage =
        totalDays === 0
          ? 0
          : ((presentDays / totalDays) * 100).toFixed(2);

      report.push({
        teacher: teacher._id,
        name: teacher.name,
        email: teacher.email,
        profileImage: teacher.profileImage,
        totalDays,
        presentDays,
        absentDays,
        percentage
      });
    }

    res.status(200).json({
      success: true,
      count: report.length,
      report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getDashboardSummary = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({
      role: "student"
    });

    const totalTeachers = await User.countDocuments({
      role: "teacher"
    });

    const totalStudentAttendance =
      await StudentAttendance.countDocuments();

    const totalTeacherAttendance =
      await TeacherAttendance.countDocuments();

    const presentStudents =
      await StudentAttendance.countDocuments({
        status: "Present"
      });

    const absentStudents =
      await StudentAttendance.countDocuments({
        status: "Absent"
      });

    const presentTeachers =
      await TeacherAttendance.countDocuments({
        status: "Present"
      });

    const absentTeachers =
      await TeacherAttendance.countDocuments({
        status: "Absent"
      });

    res.status(200).json({
      success: true,
      summary: {
        totalStudents,
        totalTeachers,
        totalStudentAttendance,
        totalTeacherAttendance,
        presentStudents,
        absentStudents,
        presentTeachers,
        absentTeachers
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export {
  getStudentReport,
  getTeacherReport,
  getDashboardSummary
};