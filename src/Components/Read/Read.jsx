
import { useEffect, useState } from "react";

// import DesignCard from "../DesignForm/DesignForm";
import { getBooks } from './../../Utilities/LocalStorage';
import DesignCard from "../DesignForm/DesignForm";


const Read = () => {
    const [read, setRead] = useState([]);

    useEffect(() => {
        const storedBooks = getBooks();
        setRead(storedBooks);
    }, []);

    return (
        <div>
            {read.map((item) => (
                <DesignCard key={item.id} item={item}></DesignCard>
            ))}
        </div>
    );
};

export default Read;