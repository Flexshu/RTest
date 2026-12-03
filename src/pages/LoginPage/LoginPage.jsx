import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import { LOGIN_URL } from '../../api/endpoints.js'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ username: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const next = {}
    if (form.username.trim() === '') {
      next.username = 'Введіть логін'
    }
    if (form.password === '') {
      next.password = 'Введіть пароль'
    } else if (form.password.length < 6) {
      next.password = 'Пароль — щонайменше 6 символів'
    }
    return next
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    setServerError(null)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch(LOGIN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username,
          password: form.password
        })
      })
      if (!response.ok) {
        setServerError('Неправильний логін або пароль')
        return
      }
      const data = await response.json()
      login({
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        accessToken: data.accessToken
      })
      navigate(location.state?.from || '/', { replace: true })
    } catch {
      setServerError('Не вдалося увійти. Спробуйте пізніше')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <h1>Вхід</h1>
        {serverError && <p className={styles.serverError}>{serverError}</p>}
        <label className={styles.field}>
          <span className={styles.label}>Логін</span>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && (
            <span className={styles.error}>{errors.username}</span>
          )}
        </label>
        <label className={styles.field}>
          <span className={styles.label}>Пароль</span>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span className={styles.error}>{errors.password}</span>
          )}
        </label>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Входимо...' : 'Увійти'}
        </button>
        <p className={styles.hint}>Тестовий акаунт: emilys / emilyspass</p>
      </form>
    </div>
  )
}