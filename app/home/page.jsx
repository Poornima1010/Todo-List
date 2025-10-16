import React from 'react';
function Home() {
  return (
    <div>
      <div style={{ textAlign: 'center' }}>
        <h2>Home Page</h2>
        <p></p>
      </div>
      <div className='homeimage'>
      <img src ="https://fashionlawjournal.com/wp-content/uploads/2024/01/shopping.png"  alt ="image" width ="600" height="300"/></div>

      <p style={{ textAlign: 'center', maxWidth: '600px', margin: '20px auto 0 auto' }}>
        This project is a simple shopping website. <br></br>The home page shows a welcome message
        and an image banner.<br></br>It introduces the site as a place to buy fashion, gadgets,
        and lifestyle products. <br></br>The design is clean and easy to use for customers.
      </p>
        <center><button className="shop-button">Shop Now</button></center>
    </div>
  );
}

export default Home;
