const Product = ({productname, info, price}) => {
    return ( 
        <section className="product-card">
        <h2>{productname}</h2>
        <h3>{info}</h3>
        <h4>{price}</h4>
         <button>Button</button>
        </section>
     );
}
 
export default Product;