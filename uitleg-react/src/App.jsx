
import { useState } from 'react';
import './App.css'
import MovieList from './components/MovieList'
import Movie from './components/Movie';


function App() {

  const[number, setNumber] = useState (10)
  const [book, setBooks] = useState ([
    {title: "book1", author: "book2"},
    {title: "book2", author: "book3"},
    {title: "book3", author: "book4"},
    {title: "book4", author: "book5"}
  ]);



  return (
    <>
      {book.map((b) => (
        <Movie/>
      ))}
    </>
  )
}

export default App
