
import { useState, useEffect } from "react";
import api from "./services/api";
import "./App.css";


function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("access")
  );
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [products, setProducts] = useState([]);
  const [productName, setProductName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [productError, setProductError] = useState("");
  const [warehouses, setWarehouses] = useState([]);
  const [warehouseName, setWarehouseName] = useState("");
  const [warehouseLocation, setWarehouseLocation] = useState("");
  const [warehouseError, setWarehouseError] = useState("");
  const [stockLevels, setStockLevels] = useState([]);
  const [stockError, setStockError] = useState("");
  const [movements, setMovements] = useState([]);
  const [movementType, setMovementType] = useState("IN");
  const [movementProduct, setMovementProduct] = useState("");
  const [movementWarehouse, setMovementWarehouse] = useState("");
  const [movementQuantity, setMovementQuantity] = useState("");
  const [movementNotes, setMovementNotes] = useState("");
  const [movementError, setMovementError] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employeeUsername, setEmployeeUsername] = useState("");
  const [employeeEmail, setEmployeeEmail] = useState("");
  const [employeePassword, setEmployeePassword] = useState("");
  const [employeeRole, setEmployeeRole] = useState("STAFF");
  const [employeeError, setEmployeeError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("accounts/login/", {
        username,
        password,
      });

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);
      setIsLoggedIn(true);
    } catch (err) {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await api.get("inventory/products/");
      setProducts(response.data.results || response.data);
      setProductError("");
    } catch (err) {
      setProductError("Could not load products. Please try again.");
    }
  };
  const fetchWarehouses = async () => {
  try {
    const response = await api.get("inventory/warehouses/");
    setWarehouses(response.data.results || response.data);
    setWarehouseError("");
  } catch (err) {
    setWarehouseError("Could not load warehouses.");
  }
};
const fetchStockLevels = async () => {
  try {
    const response = await api.get("inventory/stock-levels/");
    setStockLevels(response.data.results || response.data);
    setStockError("");
  } catch (err) {
    setStockError("Could not load stock levels.");
  }
};

const fetchMovements = async () => {
  try {
    const response = await api.get("inventory/stock-movements/");
    setMovements(response.data.results || response.data);
    setMovementError("");
  } catch (err) {
    setMovementError("Could not load stock movements.");
  }
};

const handleAddMovement = async (e) => {
  e.preventDefault();
  setMovementError("");

  try {
    await api.post("inventory/stock-movements/", {
      product: movementProduct,
      warehouse: movementWarehouse,
      movement_type: movementType,
      quantity: Number(movementQuantity),
      notes: movementNotes,
    });

    setMovementProduct("");
    setMovementWarehouse("");
    setMovementQuantity("");
    setMovementNotes("");

    await fetchMovements();
    await fetchStockLevels();

    alert("Stock movement recorded successfully!");
  } catch (err) {
    setMovementError(
      JSON.stringify(err.response?.data || "Could not record movement.")
    );
  }
};
const fetchEmployees = async () => {
  try {
    const response = await api.get("accounts/employees/list/");
    setEmployees(response.data);
    setEmployeeError("");
  } catch (error) {
    setEmployeeError(
      error.response?.data?.detail || "Could not load employees."
    );
  }
};

const handleAddEmployee = async (e) => {
  e.preventDefault();
  setEmployeeError("");

  try {
    await api.post("accounts/employees/", {
      username: employeeUsername,
      email: employeeEmail,
      password: employeePassword,
      role: employeeRole,
    });

    setEmployeeUsername("");
    setEmployeeEmail("");
    setEmployeePassword("");
    setEmployeeRole("STAFF");

    alert("Employee created successfully!");
    fetchEmployees();
  } catch (error) {
    setEmployeeError(
      JSON.stringify(error.response?.data || "Could not create employee.")
    );
  }
};

const handleAddWarehouse = async (e) => {
  e.preventDefault();
  setWarehouseError("");

  try {
    await api.post("inventory/warehouses/", {
      name: warehouseName,
      location: warehouseLocation,
    });

    setWarehouseName("");
    setWarehouseLocation("");

    await fetchWarehouses();
    alert("Warehouse added successfully!");
  } catch (err) {
    setWarehouseError(
      JSON.stringify(err.response?.data || "Could not add warehouse.")
    );
  }
};

  useEffect(() => {
  if (isLoggedIn && activeSection === "Products") {
    fetchProducts();
  }

  if (isLoggedIn && activeSection === "Warehouses") {
    fetchWarehouses();
  }

  if (isLoggedIn && activeSection === "Stock Levels") {
    fetchStockLevels();
  }
  if (isLoggedIn && activeSection === "Stock Movements") {
  fetchMovements();
  }
}, [isLoggedIn, activeSection]);

useEffect(() => {
  if (activeSection === "Employees") {
    fetchEmployees();
  }
}, [activeSection]);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setProductError("");

    try {
      await api.post("inventory/products/", {
        name: productName,
        sku: sku,
        price: price,
        description: description,
      });

      setProductName("");
      setSku("");
      setPrice("");
      setDescription("");

      await fetchProducts();
      alert("Product added successfully!");
    } catch (err) {
      setProductError(
        JSON.stringify(err.response?.data || "Could not add product.")
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setIsLoggedIn(false);
    setActiveSection("Dashboard");
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>Inventory Management</h1>
          <p>Sign in to manage your inventory</p>

          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const runningStockMovements = [];

const stockBalances = {};

[...movements]
  .sort((a, b) => a.id - b.id)
  .forEach((movement) => {
    const key = `${movement.product}-${movement.warehouse}`;

    if (stockBalances[key] === undefined) {
      stockBalances[key] = 0;
    }

    const change =
      movement.movement_type === "IN"
        ? Number(movement.quantity)
        : -Number(movement.quantity);

    stockBalances[key] += change;

    runningStockMovements.push({
      ...movement,
      stockChange: change,
      updatedStock: stockBalances[key],
    });
  });

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>Inventory Management</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h1>{activeSection}</h1>

        {activeSection === "Dashboard" && (
          <>
            <p>Manage your company's inventory in one place.</p>

            <div className="dashboard-cards">
              {["Products", "Warehouses", "Stock Levels",
                "Stock Movements", "Employees"].map((item) => (
                <div
                  className="dashboard-card"
                  key={item}
                  onClick={() => setActiveSection(item)}
                  style={{ cursor: "pointer" }}
                >
                  <h3>{item}</h3>
                  <p>Click to manage {item.toLowerCase()}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === "Products" && (
          <>
            <button onClick={() => setActiveSection("Dashboard")}>
              Back to Dashboard
            </button>

            <h2>Add New Product</h2>

            <form onSubmit={handleAddProduct} className="product-form">
              <input
                placeholder="Product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />

              <input
                placeholder="SKU"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Price"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />

              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <button type="submit">Add Product</button>
            </form>

            {productError && <p className="error">{productError}</p>}

            <h2>Product List</h2>

            <button onClick={fetchProducts}>Refresh Products</button>

            <div className="product-list">
              {products.length === 0 ? (
                <p>No products found.</p>
              ) : (
                products.map((product) => (
                  <div className="dashboard-card" key={product.id}>
                    <h3>{product.name}</h3>
                    <p>SKU: {product.sku}</p>
                    <p>Price: ₹{product.price}</p>
                    <p>{product.description}</p>
                  </div>
                ))
              )}
            </div>
          </>
        )}


{activeSection === "Warehouses" && (
  <>
    <button onClick={() => setActiveSection("Dashboard")}>
      Back to Dashboard
    </button>

    <h2>Add New Warehouse</h2>

    <form onSubmit={handleAddWarehouse} className="product-form">
      <input
        placeholder="Warehouse name"
        value={warehouseName}
        onChange={(e) => setWarehouseName(e.target.value)}
        required
      />

      <input
        placeholder="Warehouse location"
        value={warehouseLocation}
        onChange={(e) => setWarehouseLocation(e.target.value)}
        required
      />

      <button type="submit">Add Warehouse</button>
    </form>

    {warehouseError && (
      <p className="error">{warehouseError}</p>
    )}

    <h2>Warehouse List</h2>

    <button onClick={fetchWarehouses}>
      Refresh Warehouses
    </button>

    <div className="product-list">
      {warehouses.length === 0 ? (
        <p>No warehouses found.</p>
      ) : (
        warehouses.map((warehouse) => (
          <div className="dashboard-card" key={warehouse.id}>
            <h3>{warehouse.name}</h3>
            <p>Location: {warehouse.location}</p>
          </div>
        ))
      )}
    </div>
  </>
)}


{activeSection === "Stock Levels" && (
  <>
    <button onClick={() => setActiveSection("Dashboard")}>
      Back to Dashboard
    </button>

    <h2>Available Stock</h2>

    <button onClick={fetchStockLevels}>
      Refresh Stock
    </button>

    {stockError && <p className="error">{stockError}</p>}

    <div className="product-list">
      {stockLevels.length === 0 ? (
        <p>No stock records found.</p>
      ) : (
        stockLevels.map((stock) => (
          <div className="dashboard-card" key={stock.id}>
            <h3>{stock.product_name}</h3>
            <p>Warehouse: {stock.warehouse_name}</p>
            <p>Available Quantity: {stock.quantity}</p>
          </div>
        ))
      )}
    </div>
  </>
)}

{activeSection === "Stock Movements" && (
  <>
    <button onClick={() => setActiveSection("Dashboard")}>
      Back to Dashboard
    </button>

    <h2>Record Stock Movement</h2>

    <form onSubmit={handleAddMovement} className="product-form">
      <label>Movement Type</label>
      <select
        value={movementType}
        onChange={(e) => setMovementType(e.target.value)}
      >
        <option value="IN">Stock In</option>
        <option value="OUT">Stock Out</option>
      </select>

      <label>Product ID</label>
      <input
        type="number"
        placeholder="Enter product ID"
        value={movementProduct}
        onChange={(e) => setMovementProduct(e.target.value)}
        required
      />

      <label>Warehouse ID</label>
      <input
        type="number"
        placeholder="Enter warehouse ID"
        value={movementWarehouse}
        onChange={(e) => setMovementWarehouse(e.target.value)}
        required
      />

      <label>Quantity</label>
      <input
        type="number"
        min="1"
        placeholder="Enter quantity"
        value={movementQuantity}
        onChange={(e) => setMovementQuantity(e.target.value)}
        required
      />

      <label>Notes</label>
      <textarea
        placeholder="Optional notes"
        value={movementNotes}
        onChange={(e) => setMovementNotes(e.target.value)}
      />

      <button type="submit">Record Movement</button>
    </form>

    {movementError && (
      <p className="error">{movementError}</p>
    )}

    <h2>Movement History</h2>

    <button onClick={fetchMovements}>Refresh History</button>

    <div className="product-list">
  {runningStockMovements.length === 0 ? (
    <p>No movements found.</p>
  ) : (
    [...runningStockMovements].reverse().map((movement) => (
      <div className="dashboard-card" key={movement.id}>
        <h3>
          {movement.movement_type === "IN" ? "Stock In" : "Stock Out"}
        </h3>

        <p>Product ID: {movement.product}</p>
        <p>Warehouse ID: {movement.warehouse}</p>
        <p>Quantity: {movement.quantity}</p>

        <p>
          Stock Change: {movement.stockChange > 0 ? "+" : ""}
          {movement.stockChange}
        </p>

        <p>
          <strong>Updated Stock: {movement.updatedStock}</strong>
        </p>

        <p>Notes: {movement.notes}</p>
      </div>
    ))
  )}
</div>
  </>
)}

{activeSection === "Employees" && (
  <>
    <button onClick={() => setActiveSection("Dashboard")}>
      Back to Dashboard
    </button>

    <h2>Employee Management</h2>

    <h3>Add New Employee</h3>

    <form onSubmit={handleAddEmployee} className="product-form">
      <label>Username</label>
      <input
        type="text"
        value={employeeUsername}
        onChange={(e) => setEmployeeUsername(e.target.value)}
        placeholder="Enter username"
        required
      />

      <label>Email</label>
      <input
        type="email"
        value={employeeEmail}
        onChange={(e) => setEmployeeEmail(e.target.value)}
        placeholder="Enter email"
        required
      />

      <label>Password</label>
      <input
        type="password"
        value={employeePassword}
        onChange={(e) => setEmployeePassword(e.target.value)}
        placeholder="Enter password"
        required
      />

      <label>Role</label>
      <select
        value={employeeRole}
        onChange={(e) => setEmployeeRole(e.target.value)}
      >
        <option value="STAFF">Staff</option>
        <option value="MANAGER">Manager</option>
      </select>

      <button type="submit">Create Employee</button>
    </form>

    {employeeError && (
      <p className="error">{employeeError}</p>
    )}

    <h3>Employee List</h3>

    <button onClick={fetchEmployees}>Refresh Employees</button>

    <div className="product-list">
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        employees.map((employee) => (
          <div className="dashboard-card" key={employee.id}>
            <h3>{employee.username}</h3>
            <p>Email: {employee.email}</p>
            <p>Role: {employee.role}</p>
          </div>
        ))
      )}
    </div>
  </>
)}




        {!["Dashboard", "Products", "Warehouses", "Stock Levels",
   "Stock Movements", "Employees"].includes(activeSection) && (
            <>
              <button onClick={() => setActiveSection("Dashboard")}>
                Back to Dashboard
              </button>
              <p>This section will be implemented next.</p>
            </>
          )}
      </main>
    </div>
  );
}

export default App;
