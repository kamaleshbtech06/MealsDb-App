import "./About.css";

function About() {

  return (

    <div className="about">

      <div className="about-card">

        <h1>
          Welcome To Food World 🍕
        </h1>

        <p>
          Explore tasty recipes, discover global cuisines,
          and enjoy a beautiful food experience built with React.
          Search meals instantly and learn how to prepare your
          favorite dishes with ease.
        </p>

        <div className="about-features">

          <div className="feature-box">

            <h3>
              🔎 Easy Meal Search
            </h3>

            <p>
              Find meals quickly using meal name,
              category, area, or first letter search.
            </p>

          </div>

          <div className="feature-box">

            <h3>
              🍜 Delicious Recipes
            </h3>

            <p>
              View ingredients, cooking methods,
              and step-by-step preparation details.
            </p>

          </div>

          <div className="feature-box">

            <h3>
              ⚡ Fast Performance
            </h3>

            <p>
              Built using React for smooth navigation,
              quick loading, and modern UI experience.
            </p>

          </div>

          <div className="feature-box">

            <h3>
              🎨 Stylish Design
            </h3>

            <p>
              Attractive glassmorphism effects,
              animations, and responsive layouts.
            </p>

          </div>

        </div>

      </div>

    </div>

  );
}

export default About;