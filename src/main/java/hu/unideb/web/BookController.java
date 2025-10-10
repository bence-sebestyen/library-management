package hu.unideb.web;

import hu.unideb.model.Book;
import lombok.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public interface BookController {

    @GetMapping("/api/book")
    List<Book> getAllBooks();

    @GetMapping("/api/book/{isbn}")
    Book getOneBook(@NonNull @PathVariable String isbn);

    @PostMapping("/api/book")
    Book createBook(@NonNull @RequestBody Book book);

    @PutMapping("/api/book")
    Book updateBook(@NonNull @RequestBody Book book);

    @DeleteMapping("/api/book/{isbn}")
    void deleteBook(@NonNull @PathVariable String isbn);
}
