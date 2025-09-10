package com.codeWithProject.employee.controller;

import com.codeWithProject.employee.entity.LeaveRequest;
import com.codeWithProject.employee.service.LeaveRequestService;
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
public class LeaveController {

    private final LeaveRequestService leaveRequestService;

    @PostMapping("/leave")
    public ResponseEntity<ApiResponse<LeaveRequest>> createLeave(@RequestBody LeaveRequest leaveRequest) {
        try {
            LeaveRequest saved = leaveRequestService.postLeave(leaveRequest);
            return ResponseEntity.ok(ApiResponse.success("Leave created successfully", saved));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/leave")
    public ResponseEntity<ApiResponse<List<LeaveRequest>>> getAllLeave() {
        try {
            List<LeaveRequest> records = leaveRequestService.getAllLeave();
            return ResponseEntity.ok(ApiResponse.success(records));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/leave/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLeave(@PathVariable Long id) {
        try {
            leaveRequestService.deleteLeave(id);
            return ResponseEntity.ok(ApiResponse.<Void>builder()
                    .success(true)
                    .message("Leave deleted successfully")
                    .build());
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/leave/{id}")
    public ResponseEntity<ApiResponse<LeaveRequest>> getLeaveById(@PathVariable Long id) {
        try {
            LeaveRequest leaveRequest = leaveRequestService.getLeaveById(id);
            if (leaveRequest == null) {
                return ResponseEntity.status(404).body(ApiResponse.error("Leave not found"));
            }
            return ResponseEntity.ok(ApiResponse.success(leaveRequest));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }

    @PatchMapping("/leave/{id}")
    public ResponseEntity<ApiResponse<LeaveRequest>> updateLeave(
            @PathVariable Long id,
            @RequestBody LeaveRequest leaveRequest
    ) {
        try {
            LeaveRequest updated = leaveRequestService.updateLeave(id, leaveRequest);
            if (updated == null) {
                return ResponseEntity.status(404).body(ApiResponse.error("Leave not found"));
            }
            return ResponseEntity.ok(ApiResponse.success("Leave updated successfully", updated));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(ApiResponse.error(e.getMessage()));
        }
    }
}
