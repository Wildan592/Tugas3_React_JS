
import React, { useState } from 'react';
import initialBooks from './Utils/books'; 
import './App.css';

function useBookManager(initialList) {
  const [bookList, setBookList] = useState(initialList);
  const [nextId, setNextId] = useState(initialList.length + 1);

  const addBook = (newTitle) => {
    const newBook = {
      id: nextId,
      title: newTitle || `Buku Tambahan ${nextId}`,
      penulis: "Penulis Baru",
      year: new Date().getFullYear(),
      desc: "Deskripsi buku yang baru ditambahkan.",
      img: `https://picsum.photos/300/150_${nextId}`,
    };

    setBookList(prevList => [...prevList, newBook]); // 
    setNextId(prevId => prevId + 1);
  };

  return { bookList, addBook };
}

function Home() {
  const { bookList, addBook } = useBookManager(initialBooks);

  const handleAddBookClick = () => {
    addBook(`Buku Baru dari Button ${bookList.length + 1}`);
    alert("Produk baru berhasil ditambahkan!"); 
  };

  return (
    <div className="home-container">
      <h1>Tugas React JS Dasar - 3</h1>
      <h2>Daftar Buku (Total: {bookList.length})</h2>
    
      <button onClick={handleAddBookClick} className="add-button"> 
        Tambah Buku Baru 
      </button> 

      <div className="book-card-container">
        {bookList.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.img} alt={book.title} />
            <h3>{book.title}</h3>
            <p>Penulis: {book.penulis}</p>
            <p>Tahun: {book.year}</p>
            <p className="description">{book.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}//Button untuk menambahkan daftar buku bisa menjadi 9 buku

export default Home;