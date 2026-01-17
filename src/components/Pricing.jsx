const Pricing = () => {
  return (
    <section className="pricing">
      <h3>Pricing</h3>

      <div className="pricing-cards">
        <div className="card">
          <h4>Free</h4>
          <p>$0</p>
        </div>

        <div className="card highlight">
          <h4>Pro</h4>
          <p>$19</p>
        </div>

        <div className="card">
          <h4>Enterprise</h4>
          <p>$49</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
