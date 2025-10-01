package hu.unideb.repository;

import hu.unideb.model.Reader;
import lombok.NonNull;

import java.util.List;
import java.util.Optional;

public interface ReaderRepository {
    List<Reader> findAll();

    Optional<Reader> findByLibraryCardNumber(@NonNull String libraryCardNumber);

    Reader createOne(@NonNull Reader reader);

    Reader updateOne(@NonNull Reader reader);

    void deleteByLibraryCardNumber(@NonNull String libraryCardNumber);

}
