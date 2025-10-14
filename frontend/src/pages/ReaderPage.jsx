import ReaderList from "../components/ReaderList";

const readers = [
  {
    cardNumber: "123456",
    name: "John Doe",
    email: "john.doe@example.com",
    created: "2023-01-01",
    updated: "2023-01-10",
  },
  {
    cardNumber: "654321",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    created: "2023-02-01",
    updated: "2023-02-10",
  },
];

function ReaderPage() {
  return (
    <>
      <h1>Readers</h1>
      <ReaderList readers={readers} />
      );
    </>
  );
}

export default ReaderPage;
