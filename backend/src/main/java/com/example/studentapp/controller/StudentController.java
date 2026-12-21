package com.example.studentapp.controller;

import com.example.studentapp.entity.StudentEntity;
import com.example.studentapp.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // React (Vite) port
@RequestMapping("/student")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping("/register")
    public ResponseEntity<String> registerStudent(@RequestBody StudentEntity student) {

        if (student.getStudentEmail() == null || student.getStudentEmail().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email is required");
        }

        // already register aagirukka nu paakkurom
        if (studentService.emailAlreadyExists(student.getStudentEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Email already registered");
        }

        studentService.saveStudent(student);
        return ResponseEntity.status(HttpStatus.CREATED).body("Student registered successfully");
    }
}
