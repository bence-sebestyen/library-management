import React, { useState, useEffect } from "react";
import ReaderList from "../components/ReaderList";
import readerApi from "../api/readerApi";

function ReaderPage() {
  const [readers, setReaders] = useState([]);

  useEffect(() => {
    async function fetchReaders() {
      try {
        const data = await readerApi.getAll();
        setReaders(data);
      } catch (error) {
        console.error("Failed to fetch readers:", error);
      }
    }
    fetchReaders();
  }, []);

  return (
    <>
      <h1>Readers</h1>
      <ReaderList readers={readers} />
    </>
  );
}

export default ReaderPage;
