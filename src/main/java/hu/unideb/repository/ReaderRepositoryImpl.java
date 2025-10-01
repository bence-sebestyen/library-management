package hu.unideb.repository;

import hu.unideb.model.Reader;
import lombok.NonNull;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.stream.Collectors;

@Repository
public class ReaderRepositoryImpl implements ReaderRepository {

    private final Map<String, Reader> readers;

    public ReaderRepositoryImpl() {
        this.readers = new HashMap<>();
    }

    @Override
    public List<Reader> findAll() {
        return readers.values()
                .stream()
                .sorted(
                        Comparator.comparing(Reader::getLibraryCardNumber)
                )
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Reader> findByLibraryCardNumber(
            @NonNull final String libraryCardNumber) {
        return Optional.ofNullable(readers.get(libraryCardNumber));
    }

    @Override
    public Reader createOne(@NonNull Reader reader) {
        return null;
    }

    @Override
    public Reader updateOne(@NonNull Reader reader) {
        return null;
    }

    @Override
    public void deleteByLibraryCardNumber(@NonNull String libraryCardNumber) {

    }
}
