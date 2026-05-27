import MenuLink from "../MenuLink/MenuLink";
import styles from "./menu.module.css";
import logo from "../../assets/logomaxtonhall.png"

const Menu = () => {
  return (
    <header className={styles.cabecalho}>
       <img className={styles.logo} src={logo} alt="logo fundo" />
      <nav className={styles.navegacao}>
        <MenuLink to="/">Home</MenuLink>
        <MenuLink to="/rotacao">Sala Rotação</MenuLink>
        <MenuLink to="/contato">Contatos</MenuLink>
      </nav>
    </header>
  );
};

export default Menu;