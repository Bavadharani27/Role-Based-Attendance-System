import TeacherAttendance from "../models/TeacherAttendance.js";

const markTeacherAttendance = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: "Attendance status is required"
      });
    }

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const existingAttendance = await TeacherAttendance.findOne({
      teacher: req.user._id,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      }
    });

    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: "You have already marked attendance for today"
      });
    }

    const attendance = await TeacherAttendance.create({
      teacher: req.user._id,
      teacherName: req.user.name,
      status,
      date: new Date()
    });

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyTeacherAttendance = async (req, res) => {
  try {
    const attendance = await TeacherAttendance.find({
      teacher: req.user._id
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      attendance
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getTeacherAttendanceById = async (req, res) => {
  try {
    const attendance = await TeacherAttendance.find({
      teacher: req.params.teacherId
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      attendance
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllTeacherAttendance = async (req, res) => {
  try {
    const attendance = await TeacherAttendance.find()
      .populate("teacher", "name email profileImage")
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      attendance
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export {
  markTeacherAttendance,
  getMyTeacherAttendance,
  getTeacherAttendanceById,
  getAllTeacherAttendance
};