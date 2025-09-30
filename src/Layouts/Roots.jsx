import { Outlet } from 'react-router-dom';
import Navbar from '../Pages/Shared/Navbar/Navbar';

const Roots = () => {
    return (
        <div className='lg:max-w-6xl bg-slate-400 m-10 border rounded-lg'>
            
            <Navbar></Navbar>
            <Outlet></Outlet>
        </div>
    );
};

export default Roots;