import Menu from "../data.js";
import MenuItem from "./MenuItem.jsx";
import { useState } from "react";

const MenuList = () => {
    const [dishes] = useState(Menu);

    return ( 
      <section className="dish-card">
        {dishes.map(dish => (
        <MenuItem key={dish.id} title={dish.title} price={dish.price} img={dish.img} desc={dish.desc}/>
            ))}     
        </section>     
     );
}
 
export default MenuList;