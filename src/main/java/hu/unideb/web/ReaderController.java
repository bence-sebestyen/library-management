package hu.unideb.web;

import hu.unideb.model.Reader;
import lombok.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public interface ReaderController {

    @GetMapping("/api/reader")
    List<Reader> getAllReaders();

    @GetMapping("/api/reader/{cardNumber}")
    Reader getOneReader(@NonNull @PathVariable String cardNumber);

    @PostMapping("/api/reader")
    Reader createReader(@NonNull @RequestBody Reader reader);

    @PutMapping("/api/reader")
    Reader updateReader(@NonNull @RequestBody Reader reader);

    @DeleteMapping("/api/reader/{cardNumber}")
    void deleteReader(@NonNull @PathVariable String cardNumber);
}
