import styles from './BottomMenu.module.css'
import { FaHome, FaCalendarAlt, FaUser } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

function BottomMenu() {
  return (
    <nav className={styles.menu}>
      <NavLink
        to="/home"
        className={({ isActive }) =>
          `${styles.item} ${isActive ? styles.active : ''}`
        }
      >
        <FaHome />
        <span>Início</span>
      </NavLink>

      <NavLink
        to="/event"
        className={({ isActive }) =>
          `${styles.item} ${isActive ? styles.active : ''}`
        }
      >
        <FaCalendarAlt />
        <span>Eventos</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `${styles.item} ${isActive ? styles.active : ''}`
        }
      >
        <FaUser />
        <span>Perfil</span>
      </NavLink>
    </nav>
  )
}

export default BottomMenu