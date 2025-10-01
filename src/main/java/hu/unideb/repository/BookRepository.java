package hu.unideb.repository;

import hu.unideb.model.Book;
import lombok.NonNull;

import java.util.List;
import java.util.Optional;

public interface BookRepository {
    List<Book> findAll();

    Optional<Book> findByIsbn(@NonNull String isbn);

    Book createOne(@NonNull Book book);

    Book updateOne(@NonNull Book book);

    void deleteByIsbn(@NonNull String isbn);
}
