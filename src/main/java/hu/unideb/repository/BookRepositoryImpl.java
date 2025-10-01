package hu.unideb.repository;

import hu.unideb.model.Book;
import lombok.NonNull;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.stream.Collectors;

@Repository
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
    public Book createOne(@NonNull final Book book) {
        books.put(book.getIsbn(), book);
        return book;
    }

    @Override
    public Book updateOne(@NonNull final Book book) {
        if (!books.containsKey(book.getIsbn())) {
            throw new NoSuchElementException("Book with ISBN " + book.getIsbn() + " does not exist");
        }
        books.put(book.getIsbn(), book);
        return book;
    }

    @Override
    public void deleteByIsbn(@NonNull final String isbn) {
        if (books.containsKey(isbn)) {
            books.remove(isbn);
        } else  {
            throw new NoSuchElementException("Book with ISBN " + isbn + " does not exist");
        }
    }
}
