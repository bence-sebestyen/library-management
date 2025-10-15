package hu.unideb.model;

import com.fasterxml.jackson.annotation.JsonFormat;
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

    @JsonFormat(pattern = "yyyy.MM.dd HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime created;

    @JsonFormat(pattern = "yyyy.MM.dd HH:mm:ss", timezone = "Europe/Budapest")
    private OffsetDateTime updated;
}
