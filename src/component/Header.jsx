import { Link } from "react-router-dom";
import uzchess from "../assets/new.png";
import search from "../assets/search.png";
import savat from "../assets/savat.png";
import logout from "../assets/leave.png";
import stack from "../assets/Stack.png";
export default function Header() {
  return (
    <>
      <header>
        <div className="first">
          <img src={uzchess} alt="" />
          <img src={stack} alt="" />
          <select name="" id="">
            <option value="">ozbekcha</option>
          </select>
        </div>
        <nav>
          <Link to="/main/asosiy">Asosiy</Link>
          <Link to="">Yangiliklar</Link>
          <Link to="/main/courses">Kurslar</Link>
          <Link to="/main/libary">Kutubxona</Link>
          <a href="">Bog‘lanish</a>
        </nav>
        <div className="quickaccess">
          <img src={search} alt="" className="img" />
          <img src={savat} alt="" className="img" />
          <a href="">🔔</a>

          <img src={stack} alt="" />
          <button className="btn">
            Kirish <img src={logout} alt="" />
          </button>
        </div>
      </header>
    </>
  );
}
