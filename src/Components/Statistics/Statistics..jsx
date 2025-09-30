
import { Link } from 'react-router-dom';

const Statistics = () => {
  return (
    <div className="flex justify-center">
      <div className="w-full md:w-2/3 lg:w-1/2 xl:w-1/3">
        <div className="max-w-sm rounded overflow-hidden shadow-lg bg-gray-100"> {/* Changed background color to gray-100 */}
          <div className="px-6 py-4">
            <h1 className="font-bold text-xl mb-2 text-blue-700">This is Statistics page</h1> {/* Changed text color to blue-700 */}
            <p className="text-gray-600 text-base mb-4">Write Something about Statistics here</p> {/* Changed text color to gray-600 */}
            <input
              className="appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type="text"
              placeholder="Enter something"
            />
          </div>
          <div className="px-6 py-4">
            <Link
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              to="/otherpage"
            >
              Go to another page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
