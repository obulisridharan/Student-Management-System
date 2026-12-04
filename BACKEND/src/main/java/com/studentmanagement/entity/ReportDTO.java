package com.studentmanagement.entity;

public class ReportDTO {

    private Long id;
    private String name;
    private String course;
    private int totalDays;
    private int present;
    private int absent;

    public ReportDTO() {}

    public ReportDTO(Long id, String name, String course,
                     int totalDays, int present, int absent) {
        this.id = id;
        this.name = name;
        this.course = course;
        this.totalDays = totalDays;
        this.present = present;
        this.absent = absent;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCourse() {
        return course;
    }

    public int getTotalDays() {
        return totalDays;
    }

    public int getPresent() {
        return present;
    }

    public int getAbsent() {
        return absent;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public void setTotalDays(int totalDays) {
        this.totalDays = totalDays;
    }

    public void setPresent(int present) {
        this.present = present;
    }

    public void setAbsent(int absent) {
        this.absent = absent;
    }
}