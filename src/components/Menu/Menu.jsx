import MenuLink from "../MenuLink/MenuLink";
import styles from "./Menu.module.css";


const Menu = () => {
  return (
    <header>
        <img src="" alt="" />
      <nav className={styles.navegacao}>
        <MenuLink to="/">Home</MenuLink>
        <MenuLink to="/rotacao">Sala Rotação</MenuLink>
        <MenuLink to="/contato">Contatos</MenuLink>
      </nav>
    </header>
  );
};

export default Menu;