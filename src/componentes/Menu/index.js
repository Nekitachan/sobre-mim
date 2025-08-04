
import styles from './Menu.module.css';
import MenuLink from '../MenuLink';

const Menu = () => {   
    return (
        <header>
            <nav className={styles.navegacao}>
                <MenuLink to="/" >
                    Início
                </MenuLink>
                <MenuLink to="sobre-mim">
                    Sobre Mim
                </MenuLink>
                <MenuLink to="Projetos">
                    Projetos
                </MenuLink>
                <MenuLink to="Contato">
                    Contato
                </MenuLink>
            </nav>
        </header>
        
    );
};

export default Menu;