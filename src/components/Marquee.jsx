// Infinite horizontal marquee matching the target site
const ITEMS = [
  'WEB DEVELOPMENT', 'API DESIGN', 'HACKATHON FINALIST', 'IIIT RANCHI',
  'AI & ML', 'DATA ANALYSIS', 'FULL-STACK', 'REACT.JS', 'NODE.JS',
  'RANCHI, INDIA', 'OPEN TO INTERNSHIPS', 'B.TECH CSE',
]

function Track({ items, reverse }) {
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden' }}>
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee-section">
      <Track items={ITEMS} reverse={false} />
    </div>
  )
}
