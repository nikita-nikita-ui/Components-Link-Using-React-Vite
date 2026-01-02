import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>About Us</h1>
      <p>
        This website is built using React. It shows how we can create
        different pages like Home, About and Contact using components
        and routing.
      </p>

      <div className="about-box">
        <h3>Our Goal</h3>
        <p>
          Our goal is to build clean, fast and user-friendly web
          applications using modern technologies.
        </p>
      </div>
    </div>
  );
}

export default About;
