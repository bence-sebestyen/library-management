package hu.unideb.web;

import hu.unideb.model.Reader;
import lombok.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5137")
public interface ReaderController {

    @GetMapping("/api/readers")
    List<Reader> getAllReaders();

    @GetMapping("/api/readers/{cardNumber}")
    Reader getOneReader(@NonNull @PathVariable String cardNumber);

    @PostMapping("/api/readers")
    Reader createReader(@NonNull @RequestBody Reader reader);

    @PutMapping("/api/readers")
    Reader updateReader(@NonNull @RequestBody Reader reader);

    @DeleteMapping("/api/readers/{cardNumber}")
    void deleteReader(@NonNull @PathVariable String cardNumber);
}
