import { createBrowserRouter } from "react-router-dom";

import Roots from "../Layouts/Roots";
import Home from "../pages/Home";
import Listedbooks from "../Components/ListedBooks/ListedBooks";
import Statistics from "../Components/Statistics/Statistics.";
import ContactForm from "../Components/ContactForm/ContactForm";
import BooksDetails from "../Pages/BookDetails/BookDetails";
import PageToRead from "../Components/PageToRead/PageToRead";
import ErrorPage from "../pages/errorpages/errorpage";


const router = createBrowserRouter([
    {
      path: "/",
      element:<Roots></Roots> ,
       errorElement: <ErrorPage></ErrorPage>,
      children: [
        {
          path:"/",
          element:<Home></Home>,
        },
        {
            path:"/Listed Books",
            element: <Listedbooks></Listedbooks>,
          },
        {
            path: "/Page to read",
            element: <PageToRead></PageToRead>,
          },
        {
            path: "/Statistics",
            element: <Statistics></Statistics>,
          },
          {
            path: "/Listed Books-details/:id",
            element:<BooksDetails></BooksDetails>,
          },
          {
            path: "/Contact",
            element:<ContactForm></ContactForm> ,
          },
       
      ],
    },
    
    
]);
export default router;