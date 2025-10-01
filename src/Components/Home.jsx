
import React, { useState, useEffect } from 'react'; 

function Home() {
  const { bookList, addBook } = useBookManager(initialBooks);

  useEffect(() => {
    document.title = `Total Buku: ${bookList.length}`;
  }, [bookList]); 

}

export default Home;