
import image from "../../assets/image/book.png";
import { Link } from 'react-router-dom';

const Banner = () => {
    return (
        <div>
            <div className="hero min-h-screen bg-base-200 mt-4 mb-4">
                <div className="hero-content flex-col lg:flex-row-reverse items-center">
                    <img src={image} className="max-w-sm rounded-lg shadow-2xl mb-4 lg:mb-0 lg:mr-4 lg:ml-4" alt="Banner" />
                    <div>
                        <h1 className="text-5xl font-bold">Books to freshen up <br /><span className="text-orange-300">your</span> bookshelf</h1>
                        <Link to="/Listed Books" className="btn bg-green-500 hover:bg-green-600 text-white font-bold mt-4">View The List</Link>
                    </div>
                </div>
            </div>
        </div>
        
    );
};

export default Banner;