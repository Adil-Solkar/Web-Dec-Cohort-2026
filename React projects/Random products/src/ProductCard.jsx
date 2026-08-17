const ProductCard = ({ productsData }) => {
  const {
    title,
    brand,
    description,
    discountPercentage,
    price,
    rating,
    stock,
    images,
    thumbnail
  } = productsData;

  console.log(images)
  return (
    <div className="product-container">
      <img src={images[4]} alt={description} />
      <h2>{title}</h2>
      <p>{description}</p>
      <p>Rating: {rating}</p>
      <h3>{price} $</h3>
      <p>stock remaing: {stock}</p>
      
    </div>
  );
};

export default ProductCard;
