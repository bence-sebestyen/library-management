package hu.unideb.repository;

import hu.unideb.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Long> {

    List<Loan> findAllByReader_LibraryCardNumber(String libraryCardNumber);

    List<Loan> findAllByBook_Isbn(String isbn);
}
