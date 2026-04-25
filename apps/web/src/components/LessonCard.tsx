type LessonCardProps = {
  day: string
  title: string
  goal: string
}

function LessonCard({ day, title, goal }: LessonCardProps) {
  return (
    <article className='lesson-card'>
      <p className='lesson-day'>{day}</p>
      <h3>{title}</h3>
      <p>{goal}</p>
    </article>
  )
}

export default LessonCard
