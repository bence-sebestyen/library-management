package hu.unideb.runner;

import com.github.javafaker.Faker;
import hu.unideb.model.Reader;
import hu.unideb.repository.ReaderRepository;
import lombok.AllArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.OffsetDateTime;

@Component
@AllArgsConstructor
public class ReaderRunner implements CommandLineRunner {

    private static final Faker FAKER = new Faker();
    private static final Logger LOGGER = LoggerFactory.getLogger(ReaderRunner.class);
    private final ReaderRepository repository;

    public static String getLibraryCardNumber() {
        return "LIB"
                + FAKER.number().digits(4)
                + "-"
                + FAKER.number().digits(3);
    }

    @Override
    public void run(String... args) throws Exception {

        if (repository.count() > 0) {
            LOGGER.info("Readers already exist. Skipping run.");
            return;
        }

        for (int i = 0; i < 100; i++) {
                final var fullName = FAKER.name();
                final var firstName = fullName.firstName();
                final var lastName = fullName.lastName();

                final var reader = repository.save(
                        Reader.builder()
                                .libraryCardNumber(getLibraryCardNumber())
                                .name(firstName + " " + lastName)
                                .email(firstName.toLowerCase()
                                        + "." + lastName.toLowerCase()
                                        + "@example.com")
                                .created(OffsetDateTime.now())
                                .updated(OffsetDateTime.now())
                                .build()
                );
                LOGGER.info("Reader inserted: {}", reader);
            }
            LOGGER.info("All readers inserted, count: {}", repository.count());
        }
    }
