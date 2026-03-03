import './RecipeCard.scss'
import clsx from 'clsx'
import { Image } from 'minista'
import Tags from '@/components/Tags/index.js'
import Icon from '@/components/Icon/index.js'

export default (props) => {
  const { className, isLike, title, TitleTag = 'h3', tags = [], imgSrc } = props

  return (
    <article className="recipe-card">
      <a
        className={clsx('recipe-card__link', isLike && 'is-liked', className)}
        href="/"
      >
        <Image className="recipe-card__image" src={imgSrc} />
        <TitleTag className="recipe-card__title h4">{title}</TitleTag>
        <Tags className="recipe-card__tags" items={tags}></Tags>
      </a>
      <button
        className={clsx('recipe-card__like-button', isLike && 'is-liked')}
        type="button"
        aria-label={isLike ? 'Dislike' : 'Like'}
      >
        <Icon name="heart" hasFill />
      </button>
    </article>
  )
}
