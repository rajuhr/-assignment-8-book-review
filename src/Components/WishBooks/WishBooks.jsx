import { useEffect, useState } from "react";




import {  getWish } from "../../Utilities/LocalStorage";
import DesignCard from "../DesignForm/DesignForm";






const Wish = () => {
    const [wish, setWish] = useState([])
    useEffect(() => {
        const storedBook = getWish();
        setWish(storedBook)
    }, [])

    return (
        <div>
            <div> {
                wish.map((item) => <DesignCard  key={item.id} item={item}></DesignCard>)
            }</div>
        </div>
    );
};

export default Wish;