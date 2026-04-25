import type { ReactNode } from 'react'

type LessonGridProps = {
  children: ReactNode
}

function LessonGrid({ children }: LessonGridProps) {
  return <section className='lesson-grid'>{children}</section>
}

export default LessonGrid
