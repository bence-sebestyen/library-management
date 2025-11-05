package hu.unideb.web;

import hu.unideb.model.Book;
import hu.unideb.repository.BookRepository;
import lombok.AllArgsConstructor;
import lombok.NonNull;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BookControllerImpl implements BookController {

    private final BookRepository repository;

    @Override
    public List<Book> getAllBooks() {
        return repository.findAll();
    }

    @Override
    public Book getOneBook(@NonNull String isbn) {
        return repository.findByIsbn(isbn).orElseThrow(IllegalArgumentException::new);
    }

    @Override
    public Book createBook(@NonNull Book book) {
        return repository.save(book);
    }

    @Override
    public Book updateBook(@NonNull Book book) {
        return repository.save(book);
    }

    @Override
    @Transactional
    public void deleteBook(@NonNull String isbn) {
        repository.deleteByIsbn(isbn);
    }
}
