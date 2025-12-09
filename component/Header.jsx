import uzchess from "../assets/new.png";
import search from "../assets/search.png";
import savat from "../assets/savat.png";
import logout from "../assets/leave.png";
import stack from '../assets/Stack.png'
export default function Header() {
  return (
    <>
      <div className="first">
        <img src={uzchess} alt="" />
        <img src={stack} alt="" />
        <select name="" id="">
          <option value="">ozbekcha</option>
        </select>
      </div>
      <nav>
        <a href="">Asosiy</a>
        <a href="">Yangiliklar</a>
        <a href="https://uzches.vercel.app/">Kurslar</a>
        <a href="https://homework-pi-sand.vercel.app/">Kutubxona</a>
        <a href="">Bog‘lanish</a>
      </nav>
      <div className="quickaccess">
        <img src={search} alt=""  className="img"/>
        <img src={savat} alt="" className="img" />
        <a href="">🔔</a>
      
      <img src={stack} alt="" />
      <button className="btn">Kirish <img src={logout} alt="" /></button>
      </div>
    </>
  );
}
