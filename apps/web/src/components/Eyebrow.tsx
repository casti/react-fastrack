type EyebrowProps = {
  text: string
}

function Eyebrow({ text }: EyebrowProps) {
  return <p className='eyebrow'>{text}</p>
}

export default Eyebrow
