import "./home.css";
import Navbar from "./navbar";
import maggie from '../assets/maggie.webp'
import milk from '../assets/milk.webp'
import chips from'../assets/chips.jpg'
function Home() {
  return (
    <>
    <Navbar/>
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

      <section className= "featured- products">
        <h2> Featured Products</h2>
        <div className="Products-container">
          <div className="product-card">
            <img src={maggie} alt="maggie" />
            <h3> Maggi</h3>
            <p> Quick and tasty snack</p>
            <h4>  ₹10</h4>
            <button> View Details</button>
          </div>
           <div className="product-card">
            <img src={milk} alt="milk" />
            <h3> Milk</h3>
            <p> Fresh Milk for daily needs</p>
            <h4>  ₹14</h4>
            <button> View Details</button>
          </div>

          <div className="product-card">
            <img src={chips} alt="chips" />
            <h3>Chips</h3>
            <p> Crispy and tasty  snacks</p>
            <h4>  ₹20</h4>
            <button> View Details</button>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <h2>How Hostelhub Works</h2>
        <div className="steps-container">
          <div className="step-card">
            <h3>01. Explore Products </h3>
            <p> Browse and find the esssentials you need</p>
          </div>
           <div className="step-card">
            <h3>02.Contact seller  </h3>
            <p> Connect with the seller and confirm the price.</p>
          </div> <div className="step-card">
            <h3>03. Get you essentials </h3>
            <p> Recieve  your  items and enjoy hassle-free hostel life.</p>
          </div>
        </div>
      </section>

      <section className="why-choose">
  <h2>Why Choose HostelHub?</h2>

  <div className="features-container">

    <div className="feature-card">
      <h3>Easy to Use</h3>
      <p>Find hostel essentials quickly and easily.</p>
    </div>

    <div className="feature-card">
      <h3>Trusted Community</h3>
      <p>Connect with students living in your hostel.</p>
    </div>

    <div className="feature-card">
      <h3>Save Time</h3>
      <p>Get your daily essentials without going outside.</p>
    </div>

  </div>
</section>
    </div>
    </>
  );
}

export default Home;
