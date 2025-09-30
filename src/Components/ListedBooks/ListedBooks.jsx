import { useState } from "react";



import Read from "../Read/Read";
import Wish from "../WishBooks/WishBooks";







const Listedbooks = () => {
 const [tab,setTab] =useState("read")
 const [sort, setSort] = useState('');
 return (
  <div className=" container mx-auto flex flex-col justify-center">
   
   <select name="" id="" onChange={(e) => setSort(e.target.value)} className="bg-green-500 hover:bg-green-600 text-white font-bold" style={{ width: "150px", margin: "0 auto", textAlign: "center" }}>
   <option value="totalPages">Total page</option>
          <option value="rating">Rating</option>
          <option value="yearOfPublishing">Publishing year</option>
</select>



<div role="tablist" className="tabs tabs-lifted">
  <input checked={tab ==="read"} onChange={()=>setTab('read')}  type="radio" name="my_tabs_2" role="tab" className="tab"
   aria-label="Read List" />
  <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6"><Read sort={sort}></Read></div>

  <input checked={tab ==='wish'} onChange={()=>setTab('wish')}  type="radio" name="my_tabs_2" role="tab" className="tab"
   aria-label="Wish List"  />
  <div role="tabpanel" className="tab-content bg-base-100 border-base-300 rounded-box p-6"><Wish sort={sort}></Wish></div>

  
</div>
  </div>
 );
};

export default Listedbooks;