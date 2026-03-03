import './DailyRecipes.scss'
import clsx from 'clsx'
import Section from '@/layouts/Section/index.js'
import Grid from '@/components/Grid/ui/Grid.jsx'
import items from '@/sections/DailyRecipes/data.json'
import RecipeCard from '@/components/RecipeCard/ui/RecipeCard.jsx'

export default (props) => {
  const { className } = props

  const recipesSectionParam = {
    className: 'daily-recipes',
    title: 'Try this delicious recipe to make your day',
    titleId: 'daily-recipes',
    description:
      'Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim ',
  }

  return (
    <div className={clsx('daily-recipes', className)}>
      <Section {...recipesSectionParam}>
        <Grid columns={4} className="recipes">
          {items.map((item, index) => {
            const { type, ...rest } = item
            return (
              <RecipeCard
                titleExtraClassName={'h6'}
                mode={'transparent'}
                {...rest}
                key={item.title}
              />
            )
          })}
        </Grid>
      </Section>
    </div>
  )
}
