package com.studentmanagement.controller;

import com.studentmanagement.entity.AttendanceRecord;
import com.studentmanagement.service.AttendanceService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping
    public ResponseEntity<List<AttendanceRecord>> getAttendance(
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date) {

        return ResponseEntity.ok(
            attendanceService.getAttendanceByDate(date)
        );
    }

    @PutMapping
    public ResponseEntity<AttendanceRecord> updateAttendance(
            @RequestBody AttendanceRecord attendance) {

        return ResponseEntity.ok(
            attendanceService.updateAttendance(attendance)
        );
    }
}