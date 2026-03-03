import CategoryCard from '@/components/CategoryCard'
import Grid from '@/components/Grid'
import Section from '@/layouts/Section'
import './Categories.scss'
import Slider from '@/components/Slider/index.js'
import categories from '../data.json'

export default () => {
  const sliderProps = {
    slidesPerView: 'auto',
    initialSlide: 2,
    loop: true,
    loopedSlides: 2,
    speed: 100,
  }
  const slideComponentName = CategoryCard

  return (
    <Section
      className={'categories'}
      title="Categories"
      titleId="categories"
      linkLabel="View All Categories"
    >
      <Grid className="hidden-mobile categories__grid" columns={6}>
        {categories.map((category, index) => (
          <CategoryCard {...category} key={index} />
        ))}
      </Grid>

      <Slider
        className="visible-mobile categories__slider"
        sliderProps={sliderProps}
        slideComponentName={slideComponentName}
        slideComponentProps={categories}
      />
    </Section>
  )
}
