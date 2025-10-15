package hu.unideb.web;

import hu.unideb.model.Book;
import lombok.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5137")
public interface BookController {

    @GetMapping("/api/books")
    List<Book> getAllBooks();

    @GetMapping("/api/books/{isbn}")
    Book getOneBook(@NonNull @PathVariable String isbn);

    @PostMapping("/api/books")
    Book createBook(@NonNull @RequestBody Book book);

    @PutMapping("/api/books")
    Book updateBook(@NonNull @RequestBody Book book);

    @DeleteMapping("/api/books/{isbn}")
    void deleteBook(@NonNull @PathVariable String isbn);
}
