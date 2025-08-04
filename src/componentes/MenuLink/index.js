import styles from './MenuLink.module.css';
import { NavLink } from 'react-router-dom';


const MenuLink = ({ to, children, isActive }) => {

    return (
        <NavLink
            className={({ isActive }) => `
                ${styles.link}
                ${isActive ? styles.linkDestacado : ""}
            `}
            to={to}
            end
        >
            {children}
        </NavLink>
    );
};

export default MenuLink;