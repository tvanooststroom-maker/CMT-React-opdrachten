
import { useState } from 'react';
import './App.css'
import MovieList from './components/MovieList'
import Movie from './components/Movie';
import Product from './components/Product';


function App() {

  const[number, setNumber] = useState (10)
  const [book, setBooks] = useState ([

  ]);



  return (
    <>
      {book.map((b) => (
        <Movie/>
      ))}
      <Product/>
    </>
  )
}

export default App
