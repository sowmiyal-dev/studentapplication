package com.example.studentapp.repository;

import com.example.studentapp.entity.StudentEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<StudentEntity, Integer> {

    // method name paathu Spring thaanaave query ezhudhidum
    boolean existsByStudentEmail(String studentEmail);
}
