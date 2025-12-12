package hu.unideb.web;

import hu.unideb.model.Book;
import hu.unideb.model.Loan;
import hu.unideb.model.Reader;
import hu.unideb.repository.BookRepository;
import hu.unideb.repository.LoanRepository;
import hu.unideb.repository.ReaderRepository;
import lombok.AllArgsConstructor;
import lombok.NonNull;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/loans")
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class LoanController {

    private final LoanRepository loanRepository;
    private final BookRepository bookRepository;
    private final ReaderRepository readerRepository;
    private static final int LOAN_PERIOD_DAYS = 30;

    @PostMapping("/{isbn}/{libraryCardNumber}")
    @Transactional
    public ResponseEntity<Loan> loanBook(
            @PathVariable String isbn,
            @PathVariable String libraryCardNumber) {

        Book book = bookRepository.findByIsbn(isbn)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Book not found with ISBN: " + isbn));

        Reader reader = readerRepository.findByLibraryCardNumber(libraryCardNumber)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Reader not found with card number: " + libraryCardNumber));

        OffsetDateTime loanDate = OffsetDateTime.now();
        OffsetDateTime dueDate = loanDate.plusDays(LOAN_PERIOD_DAYS);

        Loan newLoan = Loan.builder()
                .book(book)
                .reader(reader)
                .loanDate(loanDate)
                .dueDate(dueDate)
                .build();

        Loan savedLoan = loanRepository.save(newLoan);
        return new ResponseEntity<>(savedLoan, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<Loan>> getAllLoans() {
        return ResponseEntity.ok(loanRepository.findAll());
    }

    @GetMapping("{id}")
    public ResponseEntity<Optional<Loan>> getOneLoan(@PathVariable Long id) {
        return ResponseEntity.ok(loanRepository.findById(id));
    }

    @PutMapping
    @Transactional
    public Loan updateLoan(
            @NonNull @RequestBody Loan loan
    ) {
        Loan existing = loanRepository.findById(loan.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Loan not found with ID: " + loan.getId()));

        if (loan.getDueDate() != null) {
            existing.setDueDate(loan.getDueDate());
        }

        String newIsbn = loan.getBook().getIsbn();

        Book newBook = this.bookRepository.findByIsbn(newIsbn)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Referenced Book not found with ISBN: " + newIsbn));

        existing.setBook(newBook);

        String newCardNumber = loan.getReader().getLibraryCardNumber();

        Reader newReader = this.readerRepository.findByLibraryCardNumber(newCardNumber)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Referenced Reader not found with card number: " + newCardNumber));

        existing.setReader(newReader);

        return loanRepository.save(existing);
    }

    @DeleteMapping("/{loanId}")
    @Transactional
    public ResponseEntity<Void> returnBook(@PathVariable Long loanId) {

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Active Loan not found with ID: " + loanId));

        loanRepository.delete(loan);
        return ResponseEntity.noContent().build();
    }
}