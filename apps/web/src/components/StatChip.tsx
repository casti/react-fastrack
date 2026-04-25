type StatChipProps = {
  label: string
  value: string
}

function StatChip({ label, value }: StatChipProps) {
  return (
    <article className='stat-chip'>
      <p className='stat-label'>{label}</p>
      <p className='stat-value'>{value}</p>
    </article>
  )
}

export default StatChip
