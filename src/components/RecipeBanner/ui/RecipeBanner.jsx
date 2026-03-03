import './RecipeBanner.scss'

export default (props) => {
  const { title, site, imgSrc } = props

  return (
    <a
      className="recipe-banner"
      href="/"
      style={{ '--recipeBannerImg': `url('${imgSrc}')` }}
    >
      <img
        className="recipe-banner__title-image"
        src="/images/title.svg"
        alt={title}
        width={172}
        height={60}
        loading="lazy"
      />
      <span className="recipe-banner__site">{site}</span>
    </a>
  )
}
