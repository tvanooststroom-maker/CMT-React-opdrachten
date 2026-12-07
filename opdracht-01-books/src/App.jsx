import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Navigation from './pages/Navigation';
import NoPage from './pages/NoPage';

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
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<Home />} />
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
};

export default App
