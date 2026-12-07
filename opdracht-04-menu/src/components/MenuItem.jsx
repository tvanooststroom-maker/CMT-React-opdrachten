const MenuItem = ({title, price, img, desc}) => {
    return ( 
        <article>
            <h2>{title}</h2>
            <h3>{price}</h3>
            <p>{desc}</p>
            <img src={img} alt="" /> 
        </article>
     );
}
 
export default MenuItem;