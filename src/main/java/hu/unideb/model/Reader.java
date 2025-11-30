package hu.unideb.model;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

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

    @JsonIgnore
    @OneToMany(mappedBy = "reader", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Loan> loans = new ArrayList<>();
}
