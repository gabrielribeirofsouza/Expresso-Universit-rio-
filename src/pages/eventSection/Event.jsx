import BottomMenu from "../../components/BottomMenu";
import { useState } from "react";
import styles from "./Event.module.css";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa";
import { useContextUser } from "../../store/context/UserContext";

function Event() {
  const { user, DEFAULT_AVATAR } = useContextUser()
  const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDay, setSelectedDay] = useState(null);
  const months = [
    "JANEIRO","FEVEREIRO","MARÇO","ABRIL","MAIO","JUNHO",
    "JULHO","AGOSTO","SETEMBRO","OUTUBRO","NOVEMBRO","DEZEMBRO"
  ];

  const days = ["DOM","SEG","TER","QUA","QUI","SEX","SAB"];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const generateCalendar = () => {
    const daysArray = [];
     const today = new Date();

    // espaços vazios antes do início do mês
    for (let i = 0; i < firstDay; i++) {
      daysArray.push(<div key={`empty-${i}`} />);
    }
    // dias do mês
    for (let i = 1; i <= totalDays; i++) {
         const isSelected = selectedDay === i;
         const isToday =
      i === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear();

      daysArray.push(
        <div className={`
         ${styles.day}
         ${isSelected ? styles.selected : ""}
         ${isToday ? styles.today : ""}
         `}
      onClick={() => setSelectedDay(i)}>
          {i}
        </div>
      );
    }

    return daysArray;
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        
        {/* Header */}
        
          <div className={styles.avatarWrapper}>
            <img
             src={user.avatar ?? DEFAULT_AVATAR}
             alt="Avatar do usuário" 
             className={styles.avatar}
                  />
          </div>
          
       

        {/* Calendário */}
        <div className={styles.calendar}>
          <div className={styles.calendarHeader}>
            <button onClick={handlePrevMonth}>
                <FaArrowAltCircleLeft />
            </button>
            <h3>{months[month]} {year}</h3>
            <button onClick={handleNextMonth}>
                <FaArrowAltCircleRight />
            </button>
          </div>

          <div className={styles.weekDays}>
            {days.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className={styles.grid}>
            {generateCalendar()}
          </div>
        </div>

        {/* Footer */}
        <div className={styles.footer}>
          INFORMAÇÕES DE TRANSPORTE
        </div>
      </div>
      <BottomMenu />
    </div>
  );
}

export default Event;