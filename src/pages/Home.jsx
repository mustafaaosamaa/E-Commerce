import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import { Container, Typography, Card, CardContent, CardMedia, Grid, Rating, Box, Button } from "@mui/material";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { deleteProduct } from "../services/productService"
import { PayPalButtons } from "@paypal/react-paypal-js";

export default function Home() {
  const [products, setProducts] = useState([]);
  const { role } = useContext(AuthContext);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);

      setProducts(products.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold" }}
      >
        Products
      </Typography>

      <Grid container spacing={3} sx={{ display: "flex", justifyContent: "center" }}>
        {products.map((product) => (
          <Grid xs={12} sm={6} md={4} key={product.id}>
            <Card
              sx={{
                width: "360px",
                height: "100%",
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.03)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="220"
                image={product.image}
                alt={product.title}
                sx={{ objectFit: "contain", py: 2 }}
              />

              <CardContent>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    height: 60,
                    overflow: "hidden",
                  }}
                >
                  {product.title}
                </Typography>

                <Typography
                  variant="h6"
                  color="primary"
                  sx={{ mb: 1 }}
                >
                  ${product.price}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Rating
                    value={product.rating.rate}
                    precision={0.1}
                    readOnly
                  />

                  <Typography variant="body2">
                    ({product.rating.rate})
                  </Typography>
                </Box>

                {role === "admin" && (
                  <Button
                    variant="contained"
                    color="error"
                    fullWidth
                    sx={{ my: 2 }}
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </Button>
                )}

                <PayPalButtons
                  style={{
                    layout: "vertical",
                    color: "blue",
                    shape: "rect",
                    label: "pay",
                  }}
                  createOrder={(data, actions) => {
                    return actions.order.create({
                      purchase_units: [
                        {
                          amount: {
                            value: product.price.toString(),
                          },
                          description: product.title,
                        },
                      ],
                    });
                  }}
                  onApprove={async (data, actions) => {
                    const details = await actions.order.capture();

                    alert(
                      `Payment successful by ${details.payer.name.given_name}`
                    );
                  }}
                  onError={(err) => {
                    console.error(err);
                    alert("Payment failed");
                  }}
                />

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}