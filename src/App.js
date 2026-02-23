import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      <header className="header">
        <h1>Tasty Moments</h1>
        <p>Delicious stories from around the world</p>
      </header>

      <section className="recipes">
        <h2>Popular Recipes</h2>

        <div className="cards">

          <div className="card">
            <img src="https://th.bing.com/th/id/OIP.QBNaguRwRjL5_ybWHOKIMgHaE8?w=304&h=203&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Pasta" />
            <h3>Pasta</h3>
            <p>Classic Italian dish</p>
          </div>

          <div className="card">
            <img src="https://th.bing.com/th/id/OIP.cfkluY_0bhY1bdh9YqtWfAHaHa?w=198&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Burger" />
            <h3>Burger</h3>
            <p>Juicy and flavorful</p>
          </div>

          <div className="card">
            <img src="https://th.bing.com/th/id/OIP.fFS-EG1mNi1PdQj_GHcEUgHaJQ?w=151&h=188&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Salad" />
            <h3>Salad</h3>
            <p>Healthy and fresh</p>
          </div>

        </div>
      </section>

      <footer className="footer">
        © 2025 Tasty Moments. All rights reserved.
      </footer>

    </div>
  );
}

export default App;