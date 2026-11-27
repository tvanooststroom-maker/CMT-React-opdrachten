import { useState } from 'react'
import './App.css'

import BookList from './components/BookList'
import Header from './components/Header'
import Layout from './components/Layout'
function App() {
  
    const [book, setBooks] = useState ([
    {title: "book1", author: "book2"},
    {title: "book2", author: "book3"},
    {title: "book3", author: "book4"},
    {title: "book4", author: "book5"}
  ])


  return (
    <Layout>
      <Header/>
      <BookList/>
    </Layout>
  )
};




export default App
