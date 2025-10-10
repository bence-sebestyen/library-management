package hu.unideb.web;

import hu.unideb.model.Reader;
import hu.unideb.repository.ReaderRepository;
import lombok.AllArgsConstructor;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@AllArgsConstructor
public class ReaderControllerImpl implements ReaderController {

    private final ReaderRepository repository;

    @Override
    public List<Reader> getAllReaders() {
        return repository.findAll();
    }

    @Override
    public Reader getOneReader(@NonNull String cardNumber) {
        return repository.findByLibraryCardNumber(cardNumber)
                .orElseThrow(IllegalArgumentException::new);
    }

    @Override
    public Reader createReader(@NonNull Reader reader) {
        return repository.createOne(reader);
    }

    @Override
    public Reader updateReader(@NonNull Reader reader) {
        return repository.updateOne(reader);
    }

    @Override
    public void deleteReader(@NonNull String cardNumber) {
        repository.deleteByLibraryCardNumber(cardNumber);
    }
}
