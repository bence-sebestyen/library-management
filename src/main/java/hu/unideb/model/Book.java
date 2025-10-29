package hu.unideb.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Builder
@Entity(name = "BOOKS")
public class Book {
    @EqualsAndHashCode.Include
    @Id
    private String isbn;
    private String title;
    private String author;
    private String genre;
}
