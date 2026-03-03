import './RecipeCard.scss'
import clsx from 'clsx'
import Tags from '@/components/Tags/index.js'
import Icon from '@/components/Icon/index.js'
import { Image } from 'minista'

export default (props) => {
  const {
    className,
    isLike,
    titleExtraClassName = 'h4',
    title,
    /**
     * ''(default), transparent
     */
    mode = '',
    TitleTag = 'h3',
    tags = [],
    imgSrc,
  } = props

  return (
    <article className={clsx('recipe-card', mode && `recipe-card--${mode}`)}>
      <a
        className={clsx('recipe-card__link', isLike && 'is-liked', className)}
        href="/"
      >
        <Image className="recipe-card__image" src={imgSrc} />
        <TitleTag className={clsx('recipe-card__title', titleExtraClassName)}>
          {title}
        </TitleTag>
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
