package hu.unideb.repository;

import hu.unideb.model.Reader;
import lombok.NonNull;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Slf4j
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
    public Reader createOne(@NonNull final Reader reader) {
        reader.setCreated(OffsetDateTime.now());
        reader.setUpdated(OffsetDateTime.now());
        readers.put(reader.getLibraryCardNumber(), reader);
        return reader;
    }

    @Override
    public Reader updateOne(@NonNull Reader reader) {
        if (!readers.containsKey(reader.getLibraryCardNumber())) {
            throw new NoSuchElementException("Reader with Library Card Number " + reader.getLibraryCardNumber() + " does not exist");
        }
        reader.setUpdated(OffsetDateTime.now());
        readers.put(reader.getLibraryCardNumber(), reader);
        return reader;
    }

    @Override
    public void deleteByLibraryCardNumber(@NonNull String libraryCardNumber) {
        if (!readers.containsKey(libraryCardNumber)) {
            throw new NoSuchElementException("Reader with Library Card Number " + libraryCardNumber + " does not exist");
        }
        readers.remove(libraryCardNumber);
    }
}
