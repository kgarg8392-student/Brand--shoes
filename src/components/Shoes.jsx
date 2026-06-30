function Shoes() {
  return (
    <div className="shoe-container">

      <div className="card">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
          alt="Red Shoe"
        />
        <h3>Red Runner</h3>
        <p>₹1999</p>
      </div>

      <div className="card">
        <img
          src="https://images.unsplash.com/photo-1543508282-6319a3e2621f"
          alt="White Shoe"
        />
        <h3>White Classic</h3>
        <p>₹2499</p>
      </div>

      <div className="card">
        <img
          src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
          alt="Black Shoe"
        />
        <h3>Black Sport</h3>
        <p>₹2999</p>
      </div>

    </div>
  );
}

export default Shoes;