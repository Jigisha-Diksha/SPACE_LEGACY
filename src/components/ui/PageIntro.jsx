function PageIntro({ eyebrow, title, description, titleId }) {
  return (
    <header className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title" id={titleId}>{title}</h1>
      <p className="page-description">{description}</p>
    </header>
  )
}

export default PageIntro
