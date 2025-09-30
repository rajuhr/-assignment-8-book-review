

import { FaRegStar } from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import { FaLocationDot } from "react-icons/fa6";
import { BiMemoryCard } from "react-icons/bi";

import { Link, } from "react-router-dom";

const DesignCard = ({ item }) => {
  const { id, bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = item || {};
  return (

    <Link to={`/Listed Books-details/${id}`}>
      <div className="card card-side bg-base-100 shadow-xl border p-5 my-5">
        <figure>
          <img src={image} alt="Movie" /></figure>
        <div className="card-body">
          <h2 className="card-title">{bookName}</h2>
          <p>By : {author}</p>
          <div className='flex items-baseline'>
            <h1 className='mr-2'>Tags</h1>
            <div className='flex gap-3'>
              <button className='btn btn-outline btn-secondary'>{tags}</button>
              <button className='btn btn-outline btn-secondary'>#Identity</button>
            </div>
            <div className='flex ml-4 gap-2  justify-center items-center'><FaLocationDot /> Year of Publishing: {yearOfPublishing}</div>
          </div>
          <div className='flex items-center w-2/4'>
            <p className='flex gap-2 justify-center items-center'><GoPeople />  Publisher: {publisher}</p>
            <p className='flex mr-6 justify-center items-center'><BiMemoryCard /> Page: {totalPages}</p>
          </div>

          <hr />
          <div className="card-actions justify-start">
            <button className="btn btn-info">Category: {category}</button>

            <button className="btn btn-outline btn-warning">Rating: {rating}</button>
            <button className="btn btn-primary">Details</button>
          </div>
        </div>
      </div>

    </Link>



  );
};

export default DesignCard;