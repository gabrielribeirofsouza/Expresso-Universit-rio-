import { useState } from 'react'
import styles from './Login.module.css'
import brasaoMoreno from '../../assets/brasao-moreno.png'
import { FiEye, FiEyeOff, FiUser, FiLock } from 'react-icons/fi'
import { useAuth } from '../../store/context/AuthContext'
import { useNavigate } from 'react-router-dom'


export default function Login() {
  const [cpf, setCpf] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const { signIn, loading, setLoading } = useAuth()
  const navigate = useNavigate()

  function handleCpfChange(e) {
    const value = e.target.value.replace(/\D/g, '')
    setCpf(value)
  } //formata o cpf

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    if(!cpf || !password ){
      alert('Preencha todos os campos')
      return
    }
    if(cpf.length < 11 || password.length < 4){
      alert('Verifique as credenciais e tente novamente')
    }
    const sucess = await signIn({cpf, password})

    if(sucess){
      navigate('/home')
    }
    setTimeout(() => {
      setLoading(false)
    }, 1500)
  }

  return (
    <main className={styles.container}>
       
      <section className={styles.card}>

  <div className={styles.brasaoWrapper}>
    <img
      src={brasaoMoreno}
      alt="Brasão oficial da Prefeitura de Moreno"
      className={styles.brasao}
    />
  </div>
        <header className={styles.header}>

          <div className={styles.titleWrapper}>
            <h1>Expresso Universitário</h1>
          </div>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <label htmlFor="cpf">CPF</label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}><FiUser /></span>
              <input
                id="cpf"
                type="text"
                inputMode="numeric"
                placeholder="000.000.000-00"
                maxLength={11}
                value={cpf}
                onChange={handleCpfChange}
                required
                
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Senha</label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}><FiLock /></span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                maxLength={8}
              />
              <button
                type="button"
                className={styles.eyeButton}
                aria-label="Mostrar ou ocultar senha"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading ? 'Entrando...' : 'Acessar '}
          </button>

          <button type="button" className={styles.forgotPassword}>
            Esqueci a senha ou alterá-la
          </button>
        </form>
      </section>
    </main>
  )
}