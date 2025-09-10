package com.codeWithProject.employee.controller;

import com.codeWithProject.employee.entity.Attendance;
import com.codeWithProject.employee.service.AttendanceService;
import com.codeWithProject.employee.utils.ApiResponse;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping("/attendance")
    public ResponseEntity<ApiResponse<Attendance>> createAttendance(@RequestBody Attendance attendance) {
        try {
            Attendance saved = attendanceService.postAttendance(attendance);
            return ResponseEntity.ok(ApiResponse.success("Attendance created successfully", saved));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
    @GetMapping("/attendance")
    public ResponseEntity<ApiResponse<List<Attendance>>> getAllAttendance() {
        try {
            List<Attendance> records = attendanceService.getAllAttendance();
            return ResponseEntity.ok(ApiResponse.success(records));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/attendance/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAttendance(@PathVariable Long id) {
        try {
            attendanceService.deleteAttendance(id);
            return ResponseEntity.ok(ApiResponse.<Void>builder()
                    .success(true)
                    .message("Attendance deleted successfully")
                    .build());
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/attendance/{id}")
    public ResponseEntity<ApiResponse<Attendance>> getAttendanceById(@PathVariable Long id) {
        try {
            Attendance attendance = attendanceService.getAttendanceById(id);
            if (attendance == null) {
                return ResponseEntity.status(404).body(ApiResponse.error("Attendance not found"));
            }
            return ResponseEntity.ok(ApiResponse.success(attendance));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PatchMapping("/attendance/{id}")
    public ResponseEntity<ApiResponse<Attendance>> updateAttendance(
            @PathVariable Long id,
            @RequestBody Attendance attendance
    ) {
        try {
            Attendance updated = attendanceService.updateAttendance(id, attendance);
            if (updated == null) {
                return ResponseEntity.status(404).body(ApiResponse.error("Attendance not found"));
            }
            return ResponseEntity.ok(ApiResponse.success("Attendance updated successfully", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
