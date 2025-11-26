import {useState} from "react";
import { searchInventory,getProductsortedbyprice,searchbyStatus } from "./Api";
// import "./Inventory/InventiryLayout.css";




function BackendTable({loaddata,onEdit,onDelete,inventory,setinventory}){
 const [search,setsearch]=useState("");
 const [sort,setsort]=useState("");
 const [searchBystatus,setsearchBystatus]=useState("");



 const handleSearch=async()=>{
 if (search.trim()===""){
 loaddata();
 }
 else{
 const res = await searchInventory(search);
 setinventory(res.data)
 }
 }



 const handlesort=async(e)=>{
 const sortvalue = e.target.value
 setsort(sortvalue)

 const res = await getProductsortedbyprice(sortvalue);
 setinventory(res.data);
 }



 const handlesearchBystatus = async(e)=>{
 const searchstatus = e.target.value;
 setsearchBystatus(searchstatus);
 if (searchstatus===""){
 loaddata();
 }
 else{
 const res = await searchbyStatus(searchstatus);
 setinventory(res.data)
 }
 }
 return (
    <section>
      <div className="table-card card">
        {/* Controls row */}
        <div className="table-controls">
          <input
            type="text"
            placeholder="searchbyproduct"
            value={search}
            onChange={(e) => setsearch(e.target.value)}
          />
          <button type="button" onClick={handleSearch}>
            Search
          </button>

          <select value={sort} onChange={handlesort}>
            <option value="">SortBy</option>
            <option value="asc">Price:Low to High</option>
            <option value="desc">Price:High to Low</option>
          </select>

          <select value={searchBystatus} onChange={handlesearchBystatus}>
            <option value="">All items</option>
            <option value="Available">Available</option>
            <option value="NotAvailable">Out of Stock</option>
          </select>
        </div>

        {/* Table with scroll wrapper */}
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>id</th>
                <th>ProductName</th>
                <th>SerailNo</th>
                <th>Price</th>
                <th>Stock</th>
                <th>category</th>
                <th>status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {inventory &&
                inventory.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.productName}</td>
                    <td>{item.serialno}</td>
                    <td>${item.price}</td>
                    <td>{item.stock}</td>
                    <td>{item.category}</td>
                    <td>{item.status}</td>
                    <td>
                      <button type="button" onClick={() => { console.log("clicked edit", item.id); onEdit(item); }}>Edit</button>
                      <button onClick={() => onDelete(item.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
 )
}
export default BackendTable;