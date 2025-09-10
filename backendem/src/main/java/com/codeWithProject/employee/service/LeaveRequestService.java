package com.codeWithProject.employee.service;

import com.codeWithProject.employee.entity.LeaveRequest;
import com.codeWithProject.employee.repository.LeaveRequestRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveRequestService {
    private final LeaveRequestRepository leaveRequestRepository;

    public LeaveRequest postLeave(LeaveRequest leaveRequest) {
        return leaveRequestRepository.save(leaveRequest);
    }

    public List<LeaveRequest> getAllLeave() {
        return leaveRequestRepository.findAll();
    }

    public void deleteLeave(Long id) {
        if (!leaveRequestRepository.existsById(id)) {
            throw new EntityNotFoundException("Leave not found");
        }
        leaveRequestRepository.deleteById(id);
    }

    public LeaveRequest getLeaveById(Long id) {
        return leaveRequestRepository.findById(id).orElse(null);
    }

    public LeaveRequest updateLeave(Long id, LeaveRequest leaveRequest) {
        LeaveRequest existing = leaveRequestRepository.findById(id).orElse(null);
        if (existing == null) {
            return null;
        }
        existing.setEmployeeName(leaveRequest.getEmployeeName());
        // Remove old date field usage
        existing.setReason(leaveRequest.getReason());
        existing.setStatus(leaveRequest.getStatus());
        existing.setStartDate(leaveRequest.getStartDate());
        existing.setEndDate(leaveRequest.getEndDate());
        return leaveRequestRepository.save(existing);
    }
}
