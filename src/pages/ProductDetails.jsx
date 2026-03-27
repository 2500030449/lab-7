import { useParams, Link, Outlet } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Product Details for ID: {id}</h2>

      <Link to="reviews">View Reviews</Link>

      <Outlet />
    </div>
  );
};

export default ProductDetails;