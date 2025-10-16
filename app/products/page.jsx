import React from 'react';
function Products() {
  const products = [
    {name: "Natural Perfume",
      price: "₹999",
      image: "https://www.adivedanatural.com/cdn/shop/articles/why-natural-perfume_900x_d821085a-b61a-45cf-8102-40ec9c99d9c0_800x.jpg?v=1615108019"},
    {name: "Wireless Headset",
      price: "₹2,499",
      image: "https://www.pcworld.com/wp-content/uploads/2025/04/Wireless-gaming-headset_edited.jpg?quality=50&strip=all"},
    {name: "Luxury Hand Bag",
      price: "₹3,299",
      image: "https://img.freepik.com/premium-photo/luxury-women-fashion-hand-bag-photography-textured-leather-bag-studio-photoshoot-high-end-luxury-bag-png_946288-32630.jpg"},
    {name: "Smart Watch",
      price: "₹1,999",
      image: "https://5.imimg.com/data5/SELLER/Default/2022/1/QZ/AO/RT/142262681/istockphoto-1301394040-170667a.jpg"}
  ];

  return (
    <div className="products-container">
      <h1 className="title">Our Products</h1>
      <p className="subtitle">Check out our range of products.</p>

      <div className="products-row">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.image} alt={item.name} className="product-image" />
            <h3 className="product-name">{item.name}</h3>
            <p className="product-price">{item.price}</p>
            <button className="shop-button">Shop Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
