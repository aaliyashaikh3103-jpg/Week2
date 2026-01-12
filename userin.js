import React, { useEffect, useState } from "react";
import axios from "axios";

const url = "https://jsonplaceholder.typicode.com/posts";

function App() {

  const [list, setList] = useState([]);
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState("");

  useEffect(() => {
    axios.get(url).then(res => {
      setList(res.data.slice(0, 5));
    });
  }, []);

  const addOrUpdateProduct = () => {
    if (editId === "") {
      axios.post(url, {
        title: name,
        body: "qty:" + qty + ", price:" + price,
        userId: 1
      }).then(res => {
        setList([
          { id: res.data.id, name, quantity: qty, price },
          ...list
        ]);
      });
    } else {
      axios.put(url + "/" + editId, {
        title: name,
        body: "qty:" + qty + ", price:" + price,
        userId: 1
      }).then(() => {
        const newList = list.map(item =>
          item.id === editId
            ? { ...item, name, quantity: qty, price }
            : item
        );
        setList(newList);
        setEditId("");
      });
    }

    setName("");
    setQty("");
    setPrice("");
  };

  const deleteProduct = (id) => {
    axios.delete(url + "/" + id).then(() => {
      setList(list.filter(item => item.id !== id));
    });
  };

  const editProduct = (item) => {
    setName(item.name);
    setQty(item.quantity);
    setPrice(item.price);
    setEditId(item.id);
  };

  return (
    <div>
      <h3>Product CRUD </h3>

      <input
        placeholder="Product Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Quantity"
        value={qty}
        onChange={e => setQty(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={e => setPrice(e.target.value)}
      />

      <button onClick={addOrUpdateProduct}>
        {editId === "" ? "Add" : "Update"}
      </button>

      <hr />

      {list.map(item => (
        <div key={item.id}>
          <b>{item.name}</b>
          <p>Quantity: {item.quantity}</p>
          <p>Price: {item.price}</p>
          <button onClick={() => editProduct(item)}>Edit</button>
          <button onClick={() => deleteProduct(item.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
}export default App;