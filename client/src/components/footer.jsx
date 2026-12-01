import { Link, useLocation } from "react-router-dom";

function Footer() {
  const location = useLocation();

  return (
    <>
      <footer>
        <h1>
          Made with love,<br></br> by Isabelle
        </h1>
        <div className="spacer"></div>
        {location.pathname === "/about" ? (
          <Link className="btn-1" to="/">
            shop
          </Link>
        ) : (
          <Link className="btn-1" to="/about">
            about
          </Link>
        )}
      </footer>
      <section className="sub-footer">
      </section>
    </>
  );
}

export default Footer;
