package hu.unideb.runner;

import com.github.javafaker.Faker;
import hu.unideb.model.Book;
import hu.unideb.repository.BookRepository;
import lombok.AllArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class BookRunner implements CommandLineRunner {

    private static final Faker FAKER = new Faker();
    private static final Logger LOGGER = LoggerFactory.getLogger(BookRunner.class);
    private final BookRepository repository;

    public static String getIsbn() {
        return  FAKER.number().numberBetween(978, 980) + "-" +
                FAKER.number().digits(1) + "-" +
                FAKER.number().digits(4) + "-" +
                FAKER.number().digits(3) + "-" +
                FAKER.number().digits(1);
    }

    @Override
    public void run(String... args) throws Exception {

        if (repository.count() > 0) {
            LOGGER.info("Books already exist. Skipping run.");
            return;
        }

        for (int i = 0; i < 100; i++) {
            final var book = repository.save(
                    Book.builder().isbn(getIsbn())
                            .title(FAKER.book().title())
                            .author(FAKER.book().author())
                            .genre(FAKER.book().genre()).build()
            );
            LOGGER.info("Book inserted: {}", book);
        }
        LOGGER.info("All books inserted, count: {}", repository.count());
    }
}
