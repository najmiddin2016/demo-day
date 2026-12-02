import style from "./Navbar.module.css";
import { SiGithub } from "react-icons/si";

const Navbar = () => {
  return (
    <div className={style.nav}>
      <h1>Najmiddin.UZ</h1>
      <ul className={style.ul}>
        <li>Bosh sahifa</li>
        <li>Men Haqimda</li>
        <li>Loyihalar</li>
        <li>Boglanish</li>
        <SiGithub />
      </ul>
    </div>
  );
};

export default Navbar;
