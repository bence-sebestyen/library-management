package hu.unideb.repository;

import hu.unideb.model.Book;
import lombok.NonNull;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

public class BookRepositoryImpl implements BookRepository {

    private final Map<String, Book> books;

    public BookRepositoryImpl() {
        this.books = new HashMap<>();
    }

    @Override
    public List<Book> findAll() {
        return List.of();
    }

    @Override
    public Optional<Book> findByIsbn(@NonNull String isbn) {
        return Optional.empty();
    }

    @Override
    public Book createOne(@NonNull Book book) {
        return null;
    }

    @Override
    public Book updateOne(@NonNull Book book) {
        return null;
    }

    @Override
    public void deleteByIsbn(@NonNull String isbn) {

    }
}
