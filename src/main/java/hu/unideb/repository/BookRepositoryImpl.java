package hu.unideb.repository;

import hu.unideb.model.Book;
import lombok.NonNull;

import java.util.*;
import java.util.stream.Collectors;

public class BookRepositoryImpl implements BookRepository {

    private final Map<String, Book> books;

    public BookRepositoryImpl() {
        this.books = new HashMap<>();
    }

    @Override
    public List<Book> findAll() {
        return books.values()
                .stream()
                .sorted(
                        Comparator.comparing(Book::getIsbn)
                )
                .collect(Collectors.toList());
    }

    @Override
    public Optional<Book> findByIsbn(@NonNull final String isbn) {
        return Optional.ofNullable(books.get(isbn));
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
