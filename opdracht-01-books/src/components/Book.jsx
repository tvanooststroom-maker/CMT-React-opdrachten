
import { useState } from "react";

const Book = ({title,author,image}) => {
    const [timesRead, setTimesRead] = useState(0);

  const ReadCount = () => {
    setTimesRead((count) => count + 1);
  };
  
  return (
    <section className='book-card'>
      <h2>{title}</h2>
      <h3>{author}</h3>
      <img src={image} alt="" /> 
      <button onClick={ReadCount}>Keer gelezen: {timesRead}</button>
    </section>
  );
};

export default Book;
