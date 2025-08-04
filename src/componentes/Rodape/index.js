import styles from './Rodape.module.css';
import {ReactComponent as MarcaRegistrada} from 'assets/marca_registrada.svg';

const Rodape = () => {
    return (
        <footer className={styles.rodape}>
            <h3>Criado por Nekimiau</h3>
            <MarcaRegistrada />
        </footer>
    );
};

export default Rodape;
