import BotaoPrincipal from 'componentes/BotaoPrincipal';
import styles from './NaoEncontrada.module.css'
import erro404 from 'assets/erro_404.png'
import { useNavigate } from 'react-router-dom';

const NaoEncontrada = () => {
    const navegar = useNavigate();

    return (
        <>
            <div className={styles.conteudoContainer}>
                <span className={styles.texto404}>404</span>
                <h1 className={styles.titulo}>Ops! Página não encontrada</h1>
                <p className={styles.paragrafo}>
                    Tem certeza de que URL está correta?
                </p>

                <div 
                    className={styles.botonContainer}
                    onClick={() => navegar(-1)}
                >
                    <BotaoPrincipal tamanho='lg'>
                        Voltar
                    </BotaoPrincipal>
                </div>

                <img
                    className={styles.imagemCahorro}
                    src={erro404}
                    alt='Cachorro de óculos e  vestido como humano'
                />
            </div>
            <div className={styles.espacoEmBranco}></div>
        </>
    );
};

export default NaoEncontrada;