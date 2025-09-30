import { FaRegStar } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const Cart = ({ item }) => {
    const { id,bookName, author, image, review, totalpages, rating, category, tags, publisher, yearOfPublishing } = item || {};
    return (
        

        <Link to={`/Listed Books-details/${id}`}>
            
        <div className="Cart  bg-base-100 shadow-xl">
                <figure><img src={image} alt="Shoes" /></figure>
                <div className="card-body">
                    <h2 className="card-title flex">

                        <div className="badge badge-secondary">{category}</div>
                        <div className="badge badge-secondary">Identity</div>
                    </h2>
                    <p className="text-3xl">{bookName}</p>
                    <p>{author}</p>
                    <hr />
                    <div className="card-actions justify-start justify-between">
                        <div className="">fiction</div>
                        <div className="flex justify-center items-center gap-4">{rating} <FaRegStar></FaRegStar></div>
                    </div>
                </div>
            </div>
        </Link>
            
        

    );
};

export default Cart;