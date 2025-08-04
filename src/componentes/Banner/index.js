import styles from './Banner.module.css';
import circuloColorido from 'assets/circulo_colorido.png';
import minhaFoto from 'assets/foto.jpg';

const Banner = () => {
    return (
        <div className={styles.banner}>
            <div className={styles.apresentacao}>                
                <h1 className={styles.titulo}>
                    Olá, Mundo!
                </h1>
                <p className={styles.paragrafo}>
                    Boas-vindas ao meu espaço pessoal! Sou um desenvolvedor Front-end apaixonado por criar interfaces dinâmicas e experiências de usuário incríveis. Sinta-se à vontade para explorar meus projetos.
                </p>
            </div>

            < div className={styles.imagens}>
                <img
                    className={styles.cirsuloColorido}
                    src={circuloColorido}
                    alt="Círculo colorido"
                    aria-hidden="hidden"
                />
                <img
                    className={styles.minhaFoto}
                    src={minhaFoto}
                    alt="Minha foto sorrindo"
                />
            </div>
        </div>
    );
};

export default Banner;