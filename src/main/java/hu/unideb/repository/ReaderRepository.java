package hu.unideb.repository;

import hu.unideb.model.Reader;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ReaderRepository extends JpaRepository<Reader, String> {

    Optional<Reader> findByLibraryCardNumber(String libraryCardNumber);

    void deleteByLibraryCardNumber(String libraryCardNumber);

}
