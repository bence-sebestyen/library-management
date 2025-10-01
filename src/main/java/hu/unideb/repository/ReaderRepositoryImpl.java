package hu.unideb.repository;

import hu.unideb.model.Reader;
import lombok.NonNull;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class ReaderRepositoryImpl implements ReaderRepository {

    private final Map<String, Reader> readers;

    public ReaderRepositoryImpl() {
        this.readers = new HashMap<>();
    }

    @Override
    public List<Reader> findAll() {
        return List.of();
    }

    @Override
    public Optional<Reader> findByLibraryCardNumber(String libraryCardNumber) {
        return Optional.empty();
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
