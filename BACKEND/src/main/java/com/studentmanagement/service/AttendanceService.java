package com.studentmanagement.service;

import com.studentmanagement.entity.AttendanceRecord;
import com.studentmanagement.entity.Student;
import com.studentmanagement.repository.AttendanceRepository;
import com.studentmanagement.repository.StudentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            StudentRepository studentRepository) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    @Transactional
    public List<AttendanceRecord> getAttendanceByDate(LocalDate date) {

        List<Student> students = studentRepository.findAll();

        for (Student student : students) {
            boolean exists = attendanceRepository
                .findByStudentIdAndAttendanceDate(student.getId(), date)
                .isPresent();

            if (!exists) {
                AttendanceRecord record = new AttendanceRecord(
                    student.getId(),
                    student.getName(),
                    student.getCourse(),
                    date,
                    "Not Marked"
                );

                attendanceRepository.save(record);
            }
        }

        return attendanceRepository.findByAttendanceDate(date);
    }

    public AttendanceRecord updateAttendance(AttendanceRecord request) {

        if (request.getStudentId() == null ||
            request.getAttendanceDate() == null) {
            throw new IllegalArgumentException(
                "Student ID and attendance date are required"
            );
        }

        if (!"Present".equals(request.getStatus()) &&
            !"Absent".equals(request.getStatus())) {
            throw new IllegalArgumentException("Invalid attendance status");
        }

        Student student = studentRepository.findById(request.getStudentId())
            .orElseThrow(() -> new RuntimeException("Student not found"));

        AttendanceRecord record = attendanceRepository
            .findByStudentIdAndAttendanceDate(
                request.getStudentId(),
                request.getAttendanceDate()
            )
            .orElseGet(AttendanceRecord::new);

        record.setStudentId(student.getId());
        record.setName(student.getName());
        record.setCourse(student.getCourse());
        record.setAttendanceDate(request.getAttendanceDate());
        record.setStatus(request.getStatus());

        return attendanceRepository.save(record);
    }
}