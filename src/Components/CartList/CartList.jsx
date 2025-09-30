import useCartData from "../../Hooks/useCartData";
import Cart from "../Cart/Cart";




const CartList = () => {
   const {data , loading} = useCartData();
   console.log(data);
    
    return (
        
        <div className="grid grid-cols-3 gap-5">
            {
                data.map((item)=><Cart  key={item.id} item={item}></Cart>)
            }
        </div>
        
    );
};

export default CartList;