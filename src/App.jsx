import { useState } from 'react'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import FilmCard from './components/FilmCard/FilmCard.jsx'
import FilmFilters from './components/FilmFilters/FilmFilters.jsx'
import { useFetch } from './hooks/useFetch.js'
import { FILMS_URL } from './api/endpoints.js'
import styles from './App.module.css'

const INITIAL_FILTERS = {
  search: '',
  director: 'all',
  sort: 'old'
}

function FilmsCatalog() {
  const { data, isLoading, error } = useFetch(FILMS_URL)
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  function handleChange(event) {
    const { name, value } = event.target
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  function handleReset() {
    setFilters(INITIAL_FILTERS)
  }

  if (isLoading) {
    return <p>⏳ Завантажуємо фільми...</p>
  }

  if (error) {
    return <p>⚠️ Не вдалося завантажити фільми: {error}</p>
  }

  const films = data

  let result = films.filter((film) =>
    film.title.toLowerCase().includes(filters.search.toLowerCase())
  )

  if (filters.director === 'miyazaki') {
    result = result.filter((film) => film.director === 'Hayao Miyazaki')
  } else if (filters.director === 'takahata') {
    result = result.filter((film) => film.director === 'Isao Takahata')
  } else if (filters.director === 'other') {
    result = result.filter(
      (film) =>
        film.director !== 'Hayao Miyazaki' && film.director !== 'Isao Takahata'
    )
  }

  let sorted = [...result]
  if (filters.sort === 'old') {
    sorted.sort(
      (a, b) => Number(a.release_date) - Number(b.release_date)
    )
  } else if (filters.sort === 'new') {
    sorted.sort(
      (b, a) => Number(a.release_date) - Number(b.release_date)
    )
  } else {
    sorted.sort((a, b) => Number(b.rt_score) - Number(a.rt_score))
  }

  return (
    <>
      <FilmFilters filters={filters} onChange={handleChange} onReset={handleReset} />
      <p className={styles.count}>
        Знайдено: {sorted.length} з {films.length}
      </p>
      {sorted.length === 0 ? (
        <p>🔍 Нічого не знайдено</p>
      ) : (
        <div className={styles.grid}>
          {sorted.map((film) => (
            <FilmCard key={film.id} film={film} />
          ))}
        </div>
      )}
    </>
  )
}

export default function App() {
  return (
    <>
      <Header title="Кінотека Ghibli" />
      <main>
        <h1>Фільми студії Ghibli</h1>
        <FilmsCatalog />
      </main>
      <Footer author="Єгор Коваленко" />
    </>
  )
}