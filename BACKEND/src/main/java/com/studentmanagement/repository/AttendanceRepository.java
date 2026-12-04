package com.studentmanagement.repository;

import com.studentmanagement.entity.AttendanceRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository
        extends JpaRepository<AttendanceRecord, Long> {

    List<AttendanceRecord> findByAttendanceDate(LocalDate attendanceDate);

    Optional<AttendanceRecord> findByStudentIdAndAttendanceDate(
        Long studentId,
        LocalDate attendanceDate
    );
}