package com.studentmanagement.service;

import com.studentmanagement.entity.AttendanceRecord;
import com.studentmanagement.entity.ReportDTO;
import com.studentmanagement.entity.Student;
import com.studentmanagement.repository.AttendanceRepository;
import com.studentmanagement.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ReportService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;

    public ReportService(
            StudentRepository studentRepository,
            AttendanceRepository attendanceRepository) {
        this.studentRepository = studentRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public List<ReportDTO> getAllReports() {

        List<Student> students = studentRepository.findAll();
        List<AttendanceRecord> attendanceRecords =
                attendanceRepository.findAll();

        List<ReportDTO> reports = new ArrayList<>();

        for (Student student : students) {

            int present = 0;
            int absent = 0;

            for (AttendanceRecord record : attendanceRecords) {

                if (record.getStudentId().equals(student.getId())) {

                    if ("Present".equals(record.getStatus())) {
                        present++;
                    } else if ("Absent".equals(record.getStatus())) {
                        absent++;
                    }
                }
            }

            int totalDays = present + absent;

            reports.add(new ReportDTO(
                    student.getId(),
                    student.getName(),
                    student.getCourse(),
                    totalDays,
                    present,
                    absent
            ));
        }

        return reports;
    }
}