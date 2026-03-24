import BottomMenu from '../../components/BottomMenu'
import { useAuth } from '../../store/context/AuthContext'
import { useContextUser } from '../../store/context/UserContext'
import styles from './Home.module.css'
import { FaUniversity, FaGraduationCap, FaSun, FaMapMarkerAlt } from 'react-icons/fa'

function Home() {
    const { user, DEFAULT_AVATAR } = useContextUser()
  
  return (
    <div className={styles.container}>
      {/* Card principal */}
      <section className={styles.card}>
        {/* Avatar */}
        <div className={styles.avatarWrapper}>
          <img
            src={user.avatar ?? DEFAULT_AVATAR}
            alt="Avatar do usuário" 
            className={styles.avatar}
          />
        </div>

        {/* Nome */}
        <h1 className={styles.userName}>{user.name}</h1>

        {/* Status */}
        <span className={styles.status}>{user.statusUser}</span>

        {/* Informações */}
        <div className={styles.infoGrid}>
          <div className={styles.infoBox}>
            <FaUniversity />
            <small>Nome da instituição</small>
            <strong>{user.instituicao}</strong>
          </div>

          <div className={styles.infoBox}>
            <FaGraduationCap />
            <small>Curso</small>
            <strong>{user.nomeCurso}</strong>
          </div>

          <div className={styles.infoBox}>
            <FaSun />
            <small>Turno</small>
            <strong>{user.turno}</strong>
          </div>

          <div className={styles.infoBox}>
            <FaMapMarkerAlt />
            <small>Cidade destino</small>
            <strong>{user.cidadeDestino}</strong>
          </div>
        </div>

        

        {/* Rodapé do card */}
        <div className={styles.footerInfo}>
          <div>
            <small>Matrícula</small>
            <strong>{user.matricula}</strong>
          </div>

          <div className={styles.separator} />

          <div>
            <small>Validade</small>
            <strong>{user.validade}</strong>
          </div>
        </div>

        <div className={styles.documentLabel}>
          DOCUMENTO DIGITAL OFICIAL
        </div>
      </section>
      <BottomMenu />
    </div>
  )
}

export default Home

