


import React, { useEffect, useState } from "react";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useParams } from "react-router-dom";






import { saveToReadList, savewishList } from "../../Utilities/LocalStorage";
import useCartData from "../../Hooks/useCartData";


const BooksDetails = () => {
    const [singleData, setSingleData] = useState({});
    const { id } = useParams();
    const { data } = useCartData();

    useEffect(() => {
        if (data) {
            const singleData = data.find((item) => item.id == id);
            setSingleData(singleData);
        }
    }, [data, id]);

    const { bookName, author, image, totalPages, rating, category, tags, publisher, yearOfPublishing } = singleData || {};

    const addRead = (e) => {
        console.log(e);
        saveToReadList(e)
    }
    const addWish = (e) => {
        console.log(e);
        savewishList(e)
    }
    return (
        <div className="card card-side mt-10 w-full bg-base-100 shadow-xl justify-center items-center">
            <figure><img className="w-full flex-1 h-[500px]" src={image} alt="Book" /></figure>
            <div className="card-body flex-1">
                <h2 className="card-title">{bookName}</h2>
                <p>By: {author}</p>
                <hr />
                <p>{category}</p>
                <hr />
                <p><span className="text-2xl font-semibold">reviews :</span>  Book reviews mean to serve as research of a book or topic. <br></br>
                    Book reviews typically range from 500 to 2,000 words in length and provide critical analysis of the book being reviewed.<br></br>
                    Book reviews tell the overall summary of a book, analyze a book, and serve as a recommendation for other readers.</p>
                <div className="flex">
                    <h2 className="text-2xl">tag</h2>
                    <div className="">
                        <button className="btn btn-outline btn-accent ml-2 ">{tags}</button>
                        <button className="btn btn-outline btn-accent">#Identity</button>
                    </div>
                </div>
                <hr />
                <div>
                    <h2>Number of Pages: <span className="ml-10">{totalPages}</span></h2>
                    <h2> Publisher: <span className="ml-24">{publisher}</span></h2>
                    <h2>Year of Publishing: <span className="ml-8">{yearOfPublishing}</span></h2>
                    <h2>Rating: <span className="ml-28">{rating}</span></h2>
                    <h2>Number of Pages: <span className="ml-9">{totalPages}</span></h2>
                </div>
                <div className="card-actions justify-start">
                    <button onClick={() => addRead(singleData)} className="btn btn-primary">Read</button>
                    <button onClick={() => addWish(singleData)} className="btn btn-primary">Wishlist</button>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
};

export default BooksDetails;