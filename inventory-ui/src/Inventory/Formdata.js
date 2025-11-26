// Formdata.jsx
import { useEffect, useState } from "react";
import { getList, createInventory, updateInventory, deleteInventory } from "./Api";
import { useForm } from "react-hook-form";
import BackendTable from "./BackedTable";
import Pagination from "./Pagination";
import "../Inventory/Inventory.css";

function Formdata() {
  const [inventory, setinventory] = useState([]);
  const { register, handleSubmit, formState: { errors }, setValue, reset } = useForm();
  const [editingId, seteditingId] = useState(null);

  // ----- PAGINATION STATE -----
  const [currentPage, setCurrentPage] = useState(1);
  const [currentItems, setCurrentItems] = useState([]);

  // <<< FIX: define a default instead of using an undefined symbol >>>

  const itemsPerPageDefault = 5;
  const [itemsPerPage, setitemsPerPage] = useState(itemsPerPageDefault);

  // totalPages guard (avoid divide by zero)
  const totalPages = Math.max(1, Math.ceil(inventory.length / Math.max(1, itemsPerPage)));

  const loaddata = async () => {
    try {
      const res = await getList();
      setinventory(res.data || []);
    } catch (err) {
      console.error("Failed to load inventory", err);
    }
  };

  useEffect(() => { loaddata(); }, []);

  // compute current page slice whenever inventory/currentPage/itemsPerPage changes
  useEffect(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setCurrentItems(inventory.slice(startIndex, endIndex));
  }, [currentPage, inventory, itemsPerPage]);

  const handlePageChange = (page) => {
    // clamp page into valid range
    const p = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ----- SUBMIT (map front-end keys to backend) -----
  const onSubmit = async (data) => {
    const payload = {
      productName: data.productName ?? "",
      serialno: data.serialno ?? "", // matches your backend field
      price: data.price === "" ? null : Number(data.price),
      stock: data.stock === "" ? null : Number(data.stock),
      category: data.category ?? "",
      status: data.status ?? "",
    };

    try {
      if (editingId) {
        await updateInventory(editingId, payload);
        alert("product updated successfully");
        seteditingId(null);
      } else {
        await createInventory(payload);
        alert("product added successfully");
      }
      await loaddata();
      reset();
    } catch (err) {
      console.error(err);
      alert("Failed to save product: " + (err.response?.data?.message || err.message));
    }
  };

  // ----- EDIT: use the exact registered field names (productName, serialno) -----
  const handleEdit = (item) => {
    console.log("editing item:", item);
    seteditingId(item.id);
    setValue("productName", item.productName ?? item.product ?? "");
    setValue("serialno", item.serialno ?? item.serialNo ?? "");
    setValue("price", item.price ?? "");
    setValue("stock", item.stock ?? "");
    setValue("category", item.category ?? "");
    setValue("status", item.status ?? "");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteInventory(id);
      await loaddata();
      alert("Product deleted successfully");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit(onSubmit)} className="inventory-form">

        <div className="form-grid">
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" placeholder="Product Name" {...register("productName", {
              required: "Product Name is Invalid",
              minLength: { value: 3, message: 'name should be atleast 3 characters' }
            })} />
            {errors.productName && <p className="error">{errors.productName.message}</p>}
          </div>

          <div className="form-group">
            <label>Serial No</label>
            <input type="text" placeholder="serialNo" {...register("serialno", {
              required: "Serial No is invalid",
              minLength: { value: 2, message: "SerialNo should be atleast 2 characters" }
            })} />
            {errors.serialno && <p className="error">{errors.serialno.message}</p>}
          </div>

          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" placeholder="price" {...register("price", {
              required: "Price is invalid",
              min: { value: 1, message: "Price should be in numbers" }
            })} />
            {errors.price && <p className="error">{errors.price.message}</p>}
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input type="number" placeholder="stock" {...register("stock", {
              required: "Stock is invalid",
              min: { value: 0, message: "Stock should be in numbers" }
            })} />
            {errors.stock && <p className="error">{errors.stock.message}</p>}
          </div>

          <div className="form-group">
            <label>Category</label>
            <input type="text" placeholder="category" {...register("category", {
              required: "Category is invalid",
              minLength: { value: 3, message: "Category should be atleast 3 characters" }
            })} />
            {errors.category && <p className="error">{errors.category.message}</p>}
          </div>

          <div className="form-group">
            <label>Status</label>
            <input type="text" placeholder="status" {...register("status", {
              required: "Status is invalid",
              minLength: { value: 3, message: "status should be Available or NotAvailable" }
            })} />
            {errors.status && <p className="error">{errors.status.message}</p>}
          </div>

          <button className="submit-btn full-width" type="submit">
            {editingId ? "Update Product" : "Add Product"}
          </button>
        </div>
      </form>

      {/* Pass paged items to the table so pagination is visible.
          BackendTable will still work because it expects setinventory/loaddata props */}
      <BackendTable
        inventory={currentItems}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loaddata={loaddata}
        setinventory={setinventory}
      />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            maxVisiblePages={7}
          />
    
          <div className="page-size-selector">
            <label>Show:</label>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setCurrentPage(1);
                setitemsPerPage(Number(e.target.value));
              }}
            >
              <div className="page-size-selector">

              <option value="5">5</option>
              <option value="10">10</option>
              </div>
            </select>
            <span> per page</span>


          </div>
        </div>

  );
}
export default Formdata;
