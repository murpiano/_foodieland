import Categories from '@/sections/Categories'
import Hero from '@/sections/Hero'
import Recipes from '@/sections/Recipes/index.js'
import Banner from '@/sections/Banner/index.js'
import InstagramView from '@/sections/instagramView/index.js'
import DailyRecipes from '@/sections/DailyRecipes/index.js'
import Subscribe from '@/sections/Subscribe/index.js'

export const metadata = {
  title: 'Home',
}

export default () => {
  return (
    <>
      <Hero />
      <Categories />
      <Recipes />
      <Banner />
      <InstagramView />
      <DailyRecipes />
      <Subscribe />
    </>
  )
}
