import Eyebrow from '../components/Eyebrow'
import PageHeading from '../components/PageHeading'
import SectionCard from '../components/SectionCard'
import SubtitleText from '../components/SubtitleText'

function HomePage() {
  return (
    <>
      <section className='hero'>
        <Eyebrow text='Main Page' />
        <PageHeading title='React Learning Starter' />
        <SubtitleText text='Use the top navigation to move between the Users and Todos pages.' />
      </section>

      <SectionCard title='How to use this starter'>
        <ul className='checklist'>
          <li>Open Users to see API-backed people data.</li>
          <li>Open Todos to see task data and toggle completion.</li>
          <li>Keep building features page-by-page as you learn.</li>
        </ul>
      </SectionCard>
    </>
  )
}

export default HomePage
