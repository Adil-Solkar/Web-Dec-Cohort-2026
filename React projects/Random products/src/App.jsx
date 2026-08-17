import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

function App() {
  // 1. Set up state variables
  const [products, setProducts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  //'https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=10&inc=category%252Cprice%252Cthumbnail%252Cimages%252Ctitle%252Cid&query=mens-watches'
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts');
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
      
        const data = await response.json();
        
        setProducts(data?.data?.data)
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);
  
  if (loading) {
    return <div>Loading Products.....</div>;
  }

  if (error) {
    return <div>Error fetching data: {error}</div>;
  }

  if (!products) return <div>Loading products....</div>

  return (
    <>
      <h1>Random Products</h1>
      <ProductCard productsData={products[0]}/>
    </>
  )

}

export default App
