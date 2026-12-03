import styles from './FilmFilters.module.css'

export default function FilmFilters({ filters, onChange, onReset }) {
  return (
    <div className={styles.filters}>
      <label className={styles.field}>
        <span className={styles.label}>Пошук за назвою</span>
        <input
          type="text"
          name="search"
          value={filters.search}
          onChange={onChange}
        />
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Режисер</span>
        <select name="director" value={filters.director} onChange={onChange}>
          <option value="all">Усі режисери</option>
          <option value="miyazaki">Хаяо Міядзакі (Hayao Miyazaki)</option>
          <option value="takahata">Ісао Такахата (Isao Takahata)</option>
          <option value="other">Інші режисери</option>
        </select>
      </label>
      <label className={styles.field}>
        <span className={styles.label}>Сортування</span>
        <select name="sort" value={filters.sort} onChange={onChange}>
          <option value="old">Спочатку старі</option>
          <option value="new">Спочатку нові</option>
          <option value="rating">За рейтингом (від найвищого)</option>
        </select>
      </label>
      <button className={styles.reset} onClick={onReset}>
        Скинути
      </button>
    </div>
  )
}