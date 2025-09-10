package com.codeWithProject.employee.controller;

import com.codeWithProject.employee.entity.Department;
import com.codeWithProject.employee.repository.DepartmentRepository;
import com.codeWithProject.employee.utils.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class DepartmentController {
    private final DepartmentRepository departmentRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Department>>> getAllDepartments() {
        List<Department> departments = departmentRepository.findAll();
        return ResponseEntity.ok(ApiResponse.success(departments));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Department>> addDepartment(@RequestBody Department department) {
        if (departmentRepository.existsByName(department.getName())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Department already exists"));
        }
        Department saved = departmentRepository.save(department);
        return ResponseEntity.ok(ApiResponse.success(saved));
    }
}
