package hu.unideb.model;

import lombok.*;

import java.time.OffsetDateTime;

@Data
@AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Builder
public class Reader {
    @EqualsAndHashCode.Include
    private String libraryCardNumber;
    private String name;
    private String email;
    private OffsetDateTime created;
    private OffsetDateTime updated;
}
