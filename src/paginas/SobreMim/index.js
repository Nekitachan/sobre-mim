import PostModelo from "componentes/PostModelo";
import fotoCapa from 'assets/sobre_mim_capa.png';
import styles from './SobreMim.module.css';
import fotoSobreMim from 'assets/neki.jpeg'


const SobreMim = () => {
    return (
        <PostModelo
            fotoCapa={fotoCapa}
            titulo="Sobre Mim"
        >
            <h3 className={styles.subtitulo}>
                Olá, sou Nekimiau
            </h3>

            <img
                src={fotoSobreMim}
                alt="Foto de perfil do Nekimiau"
                className={styles.fotoSobreMim}
            />

            <p className={styles.paragrafo}>
                A minha jornada no mundo da programação começou com uma profunda curiosidade sobre como a web funcionava. Rapidamente, mergulhei de cabeça em CSS e JavaScript, fascinado pela capacidade de transformar linhas de código em experiências visuais interativas. Essa paixão inicial foi o alicerce para tudo o que viria a seguir, impulsionando-me a procurar constantemente novos desafios e tecnologias para dominar.
            </p>

            <p className={styles.paragrafo}>
                Um dos meus primeiros grandes desafios foi no universo do e-commerce, onde tive a oportunidade de trabalhar extensivamente com Adobe Commerce (anteriormente Magento). Esta experiência foi crucial, pois não só aprofundou os meus conhecimentos em front-end, como também me obrigou a navegar pela complexidade do PHP para personalizar temas e módulos, entendendo a fundo a integração entre o que o utilizador vê e a lógica de negócio que o suporta.
            </p>

            <p className={styles.paragrafo}>
                Com uma base sólida, a minha carreira evoluiu naturalmente para o ecossistema moderno de JavaScript. Abracei o React pela sua eficiência na construção de UIs componentizadas e escaláveis, e explorei o Vue.js pela sua simplicidade e curva de aprendizagem amigável. Trabalhar com estes frameworks permitiu-me criar aplicações web rápidas, reativas e ricas em funcionalidades, sempre com foco na melhor experiência de utilizador possível.
            </p>

            <p className={styles.paragrafo}>
                Hoje, sinto-me um profissional versátil, capaz de transitar entre diferentes tecnologias e paradigmas para encontrar a melhor solução para cada projeto. Estou sempre entusiasmado com a próxima oportunidade de aprender, colaborar e construir algo inovador. Se você tem um projeto em mente ou simplesmente quer trocar ideias, não hesite em entrar em contato!
            </p>

        </PostModelo>
    );
};

export default SobreMim;