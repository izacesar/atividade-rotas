import styles from "./Banner.module.css"
import bannerImg from "../../assets/jameseruby.jpg"

const Banner = () => {
    return (
        <div className={styles.banner}>
            <div>
                <h1 className={styles.tituloBanner}>Maxton Hall</h1>
                <p className={styles.paragrafoBanner}>Quando Ruby testemunha, sem querer, um segredo explosivo na escola particular de Maxton Hall, o arrogante e milionário herdeiro James Beaufort tem que lidar, para seu desgosto, com a perspicaz estudante bolsista, e está determinado a silenciar Ruby. A apaixonada troca de insultos entre eles surpreendentemente acende uma faísca...</p>
            </div>
            <div className={styles.imagens}>
                <img className={styles.bannerImg} src={bannerImg} alt="Imagem do banner" />
            </div>
        </div>
    )
}

export default Banner;