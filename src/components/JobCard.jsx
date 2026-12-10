
function JobCard({
  id,
  category,
  categoryClass,
  icon,
  iconClass,
  company,
  title,
  description,
  tags = [],
  salary,
  payment,
  location,
  isSaved,
  onToggleSave,
  onApply,
  applying,
  applyMessage
}) {
  return (
    <article className="job-card">
      <div className="job-top">
        <span className={`category ${categoryClass}`}>
          {category}
        </span>

        <button
          className={`save-button ${isSaved ? 'saved' : ''}`}
          aria-label={isSaved ? 'Remover dos favoritos' : 'Salvar vaga'}
          onClick={onToggleSave}
          type="button"
        >
          {isSaved ? '♥' : '♡'}
        </button>
      </div>

      <div className="company">
        <div className={`company-icon ${iconClass}`}>
          {icon}
        </div>

        <span>{company}</span>
        <span className="verified">✓</span>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      {location && (
        <p className="job-location">⌖ {location}</p>
      )}

      <div className="tags">
        {tags.map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>

      <div className="job-bottom">
        <div>
          <strong>{salary}</strong>
          <small>{payment}</small>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-dark apply-button"
        onClick={() => onApply(id)}
        disabled={applying}
      >
        {applying ? 'Enviando...' : 'Quero me candidatar ↗'}
      </button>

      {applyMessage && (
        <p className="apply-message" role="status">
          {applyMessage}
        </p>
      )}
    </article>
  )
}

export default JobCard
