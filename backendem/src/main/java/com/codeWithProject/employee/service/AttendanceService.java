package com.codeWithProject.employee.service;

import com.codeWithProject.employee.entity.Attendance;
import com.codeWithProject.employee.repository.AttendanceRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AttendanceService {
    private final AttendanceRepository attendanceRepository;

    public Attendance postAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public void deleteAttendance(Long id) {
        if (!attendanceRepository.existsById(id)) {
            throw new EntityNotFoundException("Attendance not found");
        }
        attendanceRepository.deleteById(id);
    }

    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id).orElse(null);
    }

    public Attendance updateAttendance(Long id, Attendance attendance) {
        Attendance existing = attendanceRepository.findById(id).orElse(null);
        if (existing == null) {
            return null;
        }
        existing.setEmployeeName(attendance.getEmployeeName());
        existing.setDate(attendance.getDate());
        existing.setStatus(attendance.getStatus());
        return attendanceRepository.save(existing);
    }
}
