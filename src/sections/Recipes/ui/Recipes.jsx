import './Recipes.scss'
import clsx from 'clsx'
import Section from '@/layouts/Section/index.js'
import Grid from '@/components/Grid/index.js'
import RecipeCard from '@/components/RecipeCard/index.js'
import items from '../data.json'
import RecipeBanner from '@/components/RecipeBanner/index.js'

export default (props) => {
  const { className } = props

  const recipesSectionParam = {
    className: 'recipes',
    title: 'Simple and tasty recipes',
    titleId: 'recipes',
    description:
      'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim ',
    isHeaderVertical: true,
  }

  return (
    <div className={clsx('recipes', className)}>
      <Section {...recipesSectionParam}>
        <Grid columns={3} className="recipes">
          {items.map((item, index) => {
            const { type, ...rest } = item
            if (type === 'banner') {
              return <RecipeBanner {...rest} key={item.title} />
            }
            return <RecipeCard {...rest} key={item.title} />
          })}
        </Grid>
      </Section>
    </div>
  )
}
