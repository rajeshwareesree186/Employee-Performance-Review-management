
package com.example.demo3.Model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "employeeName", nullable = false, length = 100)
    private String empName;

    @Column(name = "employeeCode", nullable = false, length = 100)
    private String empCode;

    @Column(name = "department", nullable = false, length = 50)
    private String department;

    @Column(name = "reviewPeriod", nullable = false, length = 100)
    private String reviewPeriod;

    @Column(name = "performanceScore", nullable = false)
    private double performanceScore;

    @Column(name = "reviewerName", nullable = false)
    private String reviewerName;

    @Column(name = "reviewDate", nullable = false)
    private LocalDate reviewDate;

    @Column(name = "feedback")
    private String feedback;

    public Employee() {
    }

    public Employee(Long id, String empName, String empCode,
                    String department, String reviewPeriod,
                    double performanceScore, String reviewerName,
                    LocalDate reviewDate, String feedback) {

        this.id = id;
        this.empName = empName;
        this.empCode = empCode;
        this.department = department;
        this.reviewPeriod = reviewPeriod;
        this.performanceScore = performanceScore;
        this.reviewerName = reviewerName;
        this.reviewDate = reviewDate;
        this.feedback = feedback;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmpName() {
        return empName;
    }

    public void setEmpName(String empName) {
        this.empName = empName;
    }

    public String getEmpCode() {
        return empCode;
    }

    public void setEmpCode(String empCode) {
        this.empCode = empCode;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getReviewPeriod() {
        return reviewPeriod;
    }

    public void setReviewPeriod(String reviewPeriod) {
        this.reviewPeriod = reviewPeriod;
    }

    public double getPerformanceScore() {
        return performanceScore;
    }

    public void setPerformanceScore(double performanceScore) {
        this.performanceScore = performanceScore;
    }

    public String getReviewerName() {
        return reviewerName;
    }

    public void setReviewerName(String reviewerName) {
        this.reviewerName = reviewerName;
    }

    public LocalDate getReviewDate() {
        return reviewDate;
    }

    public void setReviewDate(LocalDate reviewDate) {
        this.reviewDate = reviewDate;
    }

    public String getFeedback() {
        return feedback;
    }

    public void setFeedback(String feedback) {
        this.feedback = feedback;
    }
}
