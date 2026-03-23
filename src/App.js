import React, { useEffect, useState } from "react";

function App() {
  const [orders, setOrders] = useState([]);

  // Fetch customer orders
  const fetchOrders = () => {
    fetch("http://localhost:5000/customers/1/orders")
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Update order status
  const updateOrder = (id) => {
    fetch(`http://localhost:5001/orders/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status: "Delivered" })
    })
    .then(res => res.json())
    .then(() => {
      alert("Order updated successfully!");
      fetchOrders(); // 🔁 refresh UI
    })
    .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Customer Orders</h1>

      {orders.map(order => (
        <div key={order.order_id}>
          <p><strong>Order ID:</strong> {order.order_id}</p>
          <p><strong>Status:</strong> {order.status}</p>

          <button onClick={() => updateOrder(order.order_id)}>
            Update Status
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;

