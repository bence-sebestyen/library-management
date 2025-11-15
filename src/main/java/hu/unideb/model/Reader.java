package hu.unideb.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Builder
@Entity
@Table(name = "READERS")
public class Reader {
    @EqualsAndHashCode.Include
    @Id
    private String libraryCardNumber;

    private String name;

    private String email;

    @JsonFormat(pattern = "yyyy.MM.dd. HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime created;

    @JsonFormat(pattern = "yyyy.MM.dd. HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime updated;

    @PrePersist
    protected void onCreate() {
        created = OffsetDateTime.now();
        updated = OffsetDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updated = OffsetDateTime.now();
    }
}
