import Book from './Book'
import BookCounter from './BookCounter'
import { useState } from "react";
const BookList = () => {

          
  const [books, setBooks] = useState([
    { title: "Harry potter", author: "J.K Rolling", image: "./images/book-1.png" },
    { title: "Fanasia 6", author: "Geronimo Stilton", image: "./images/book-2.png" },
    { title: "The hunger games", author: "Suzanne Collins", image: "./images/book-3.png" }
  ])
      return ( 
        <section>
            <BookCounter count={books.length} />
            {books.map(book => (
        <Book title={book.title} author={book.author} image={book.image}/>
            ))}          
        </section>
      )
    }
 
export default BookList;