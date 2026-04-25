type SubtitleTextProps = {
  text: string
}

function SubtitleText({ text }: SubtitleTextProps) {
  return <p className='subtitle'>{text}</p>
}

export default SubtitleText
