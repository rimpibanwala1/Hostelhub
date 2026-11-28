import "./home.css";
function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1> Welcome to Hostelhub</h1>
        <p>Everything you need for hostel life, just one click away</p>
        <div className="hero-buttons">
          <button>Explore essentials</button>
          <button>post an item</button>
        </div>
      </section>
      <div className="categories">

        <h2> Explore Categories</h2>
        <div className="category-container">
          <div className="category-card">
          <h3> Food</h3>
          <p> Fresh food and snacks for hostel life .</p>
          </div>

          <div className="category-card">
          <h3> Grocery</h3>
          <p> Daily grocery items  for hostel  needs.</p>
          </div>
         
          <div className="category-card">
          <h3> Essentials </h3>
          <p> Everything you need for hostel living .</p>
          </div>
    

        </div>
      </div>
      <section className =" business-promotion">
        <h2> Promote your Small Business </h2>
        <p>
          Have a small business? Showcase your products  and reach more hostel students  with Hostelhub.
        </p>
        <button> Promote Your Business </button>
      </section>
    </div>
  );
}

export default Home;
