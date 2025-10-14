import ReaderList from "./ReaderList";

const readers = [
  {
    cardNumber: "123456",
    name: "John Doe",
    email: "johndoe.@example.com",
    created: "2023-01-01",
    updated: "2023-01-10",
  },
  {
    cardNumber: "654321",
    name: "Jane Smith",
    email: "janesmith.example.com",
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
