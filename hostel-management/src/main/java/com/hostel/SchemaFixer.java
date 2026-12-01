package com.hostel;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Repairs an old HostelStudents table (created by an earlier version) whose StudentID
 * column is not AUTO_INCREMENT. Hibernate's ddl-auto=update never changes existing columns.
 */
@Component
public class SchemaFixer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SchemaFixer.class);
    private final JdbcTemplate jdbc;

    public SchemaFixer(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public void run(ApplicationArguments args) {
        try {
            List<String> extra = jdbc.queryForList(
                "SELECT EXTRA FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() "
              + "AND LOWER(TABLE_NAME) = 'hostelstudents' AND LOWER(COLUMN_NAME) = 'studentid'",
                String.class);
            if (extra.isEmpty() || extra.get(0).toLowerCase().contains("auto_increment")) return;

            log.warn("StudentID is not AUTO_INCREMENT - fixing the table...");
            try {
                jdbc.execute("ALTER TABLE HostelStudents MODIFY StudentID INT NOT NULL AUTO_INCREMENT");
            } catch (Exception e) {   // column is not a key yet
                jdbc.execute("ALTER TABLE HostelStudents MODIFY StudentID INT NOT NULL AUTO_INCREMENT, "
                           + "ADD PRIMARY KEY (StudentID)");
            }
            log.info("StudentID is now AUTO_INCREMENT.");
        } catch (Exception e) {
            log.error("Could not fix the table automatically. Run: DROP DATABASE hostel_db; and restart.", e);
        }
    }
}
