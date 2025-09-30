package hu.unideb.model;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Builder
public class Book {
    @EqualsAndHashCode.Include
    private String isbn;
    private String title;
    private String author;
    private String genre;
}
