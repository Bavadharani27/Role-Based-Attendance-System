import StudentAttendance from "../models/StudentAttendance.js";

const markStudentAttendance = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Attendance status is required"
      });
    }

    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid attendance status"
      });
    }

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const existingAttendance = await StudentAttendance.findOne({
      student: req.user._id,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for today"
      });
    }

    const attendance = await StudentAttendance.create({
      student: req.user._id,
      studentName: req.user.name,
      status
    });

    return res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyStudentAttendance = async (req, res) => {
  try {
    const attendance = await StudentAttendance.find({
      student: req.user._id
    }).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: attendance.length,
      attendance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getStudentAttendanceById = async (req, res) => {
  try {
    const attendance = await StudentAttendance.find({
      student: req.params.studentId
    }).sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: attendance.length,
      attendance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllStudentAttendance = async (req, res) => {
  try {
    const attendance = await StudentAttendance.find()
      .populate("student", "name email profileImage")
      .sort({ date: -1 });

    return res.status(200).json({
      success: true,
      count: attendance.length,
      attendance
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export {
  markStudentAttendance,
  getMyStudentAttendance,
  getStudentAttendanceById,
  getAllStudentAttendance
};