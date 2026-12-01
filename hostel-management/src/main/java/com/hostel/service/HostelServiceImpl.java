package com.hostel.service;

import com.hostel.dto.HostelStudentDTO;
import com.hostel.entity.HostelStudent;
import com.hostel.exception.ResourceNotFoundException;
import com.hostel.repository.HostelRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Sort;
import org.springframework.jdbc.core.ConnectionCallback;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class HostelServiceImpl implements HostelService {

    private final HostelRepository repo;
    private final BigDecimal totalFees;
    private final JdbcTemplate jdbc;

    public HostelServiceImpl(HostelRepository repo,
                             @Value("${hostel.total-fees:50000}") BigDecimal totalFees,
                             JdbcTemplate jdbc) {
        this.repo = repo;
        this.totalFees = totalFees;
        this.jdbc = jdbc;
    }

    /** Next auto-generated StudentID, read from the MySQL table's AUTO_INCREMENT counter. */
    @Override
    public Integer getNextId() {
        try {
            Integer next = jdbc.execute((ConnectionCallback<Integer>) con -> {
                try (Statement st = con.createStatement()) {
                    try { st.execute("SET SESSION information_schema_stats_expiry = 0"); }   // avoid cached value (MySQL 8)
                    catch (SQLException ignored) { }
                    try (ResultSet rs = st.executeQuery(
                            "SELECT AUTO_INCREMENT FROM information_schema.TABLES "
                          + "WHERE TABLE_SCHEMA = DATABASE() AND LOWER(TABLE_NAME) = 'hostelstudents'")) {
                        return rs.next() ? rs.getInt(1) : null;
                    }
                }
            });
            if (next != null && next > 0) return next;
        } catch (Exception ignored) { }
        // fallback: highest existing ID + 1
        return repo.findAll().stream().map(HostelStudent::getStudentId)
                   .max(Integer::compare).orElse(0) + 1;
    }

    @Override
    public BigDecimal getTotalFees() {
        return totalFees;
    }

    @Override
    public HostelStudentDTO addStudent(HostelStudentDTO dto) {
        HostelStudent s = new HostelStudent();
        copy(dto, s);                      // ID is never taken from the request: DB auto-generates it
        return toDto(repo.save(s));
    }

    @Override
    public List<HostelStudentDTO> getAllStudents() {
        return repo.findAll().stream().map(this::toDto).toList();
    }

    @Override
    public HostelStudentDTO getStudentById(Integer id) {
        return toDto(find(id));
    }

    @Override
    public HostelStudentDTO updateStudent(Integer id, HostelStudentDTO dto) {
        HostelStudent s = find(id);        // primary key stays the one from the path - never changed
        copy(dto, s);
        return toDto(repo.save(s));
    }

    @Override
    public void deleteStudent(Integer id) {
        repo.delete(find(id));
    }

    @Override
    public List<HostelStudentDTO> getPendingFeesGreaterThan(BigDecimal amount) {
        return repo.findByPendingFeesGreaterThan(amount).stream().map(this::toDto).toList();
    }

    @Override
    public List<HostelStudentDTO> getByRoom(String roomNo) {
        if (roomNo == null || roomNo.isBlank()) {          // no room given -> list everyone, grouped by room
            return repo.findAll(Sort.by("roomNumber")).stream().map(this::toDto).toList();
        }
        return repo.findByRoomNumber(roomNo.trim()).stream().map(this::toDto).toList();
    }

    @Override
    public List<HostelStudentDTO> getByAdmissionBetween(LocalDate start, LocalDate end) {
        if (start == null) start = LocalDate.of(2000, 1, 1);   // defaults so the plain URL also works
        if (end == null) end = LocalDate.now();
        if (start.isAfter(end)) {
            throw new IllegalArgumentException("Start date cannot be after end date");
        }
        return repo.findByAdmissionDateBetween(start, end).stream().map(this::toDto).toList();
    }

    private HostelStudent find(Integer id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID " + id));
    }

    private void copy(HostelStudentDTO d, HostelStudent s) {
        if (d.getFeesPaid().compareTo(totalFees) > 0) {
            throw new IllegalArgumentException("Fees paid cannot be more than the total fees (" + totalFees + ")");
        }
        s.setStudentName(d.getStudentName().trim());
        s.setRoomNumber(d.getRoomNumber().trim());
        s.setAdmissionDate(d.getAdmissionDate());
        s.setFeesPaid(d.getFeesPaid());
        s.setPendingFees(totalFees.subtract(d.getFeesPaid()));   // automatic calculation
    }

    private HostelStudentDTO toDto(HostelStudent s) {
        HostelStudentDTO d = new HostelStudentDTO();
        d.setStudentId(s.getStudentId());
        d.setStudentName(s.getStudentName());
        d.setRoomNumber(s.getRoomNumber());
        d.setAdmissionDate(s.getAdmissionDate());
        d.setFeesPaid(s.getFeesPaid());
        d.setPendingFees(s.getPendingFees());
        d.setTotalFees(totalFees);
        return d;
    }
}
