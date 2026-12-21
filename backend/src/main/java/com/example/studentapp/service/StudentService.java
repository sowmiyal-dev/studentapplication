package com.example.studentapp.service;

import com.example.studentapp.entity.StudentEntity;
import com.example.studentapp.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    public boolean emailAlreadyExists(String email) {
        return studentRepository.existsByStudentEmail(email);
    }

    public StudentEntity saveStudent(StudentEntity student) {
        return studentRepository.save(student);
    }
}
