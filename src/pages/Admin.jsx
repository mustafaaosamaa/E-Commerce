import { useState } from "react";
import { Container, TextField, Button, Typography, Card, CardContent } from "@mui/material";
import { addProduct } from "../services/productService";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);
  const [image, setImage] = useState("");
  const [rate, setRate] = useState("");

  const handleAddProduct = async (e) => {
    e.preventDefault();

    const newProduct = {
      title,
      price: Number(price),
      image,
      rating: {
        rate: Number(rate),
      },
    };

    try {
      await addProduct(newProduct);

      alert("Product added successfully!");
      setTitle("");
      setPrice("");
      setImage("");
      setRate("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" gutterBottom>
        Add Product
      </Typography>

      <form onSubmit={handleAddProduct}>
        <TextField
          fullWidth
          label="Product Title"
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <TextField
          fullWidth
          label="Price"
          margin="normal"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <TextField
          fullWidth
          label="Image URL"
          margin="normal"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <TextField
          fullWidth
          label="Rating Rate"
          margin="normal"
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <Button fullWidth variant="contained" type="submit">
          Add Product
        </Button>
      </form>

      {products.map((p) => (
        <Card key={p.id} sx={{ mt: 2 }}>
          <CardContent>
            <Typography>{p.title}</Typography>
            <Typography>{p.price} $</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}