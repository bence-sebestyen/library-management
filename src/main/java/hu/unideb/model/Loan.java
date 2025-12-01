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
@Table(name = "LOANS")
public class Loan {
    @EqualsAndHashCode.Include
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "reader_card_number", nullable = false)
    private Reader reader;

    @ManyToOne
    @JoinColumn(name = "book_isbn", nullable = false)
    private Book book;

    @JsonFormat(pattern = "yyyy.MM.dd. HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime loanDate;

    @JsonFormat(pattern = "yyyy.MM.dd. HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime dueDate;


}
