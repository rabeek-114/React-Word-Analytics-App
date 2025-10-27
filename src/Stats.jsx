export default function Stats({character, word, facebook, insta}) {
  return (
    <section className="stats">
     <Stat label="Characters" count={character}  />
     <Stat label="Words" count={word} />
     <Stat label="Facebook" count={facebook} />
     <Stat label="Instagram" count={insta} />
    </section>
  )
}

function Stat({ label, count }) {
  return (
    <div className="stat">
      <section>
        <span className={`stat__number ${count < 0 ? "stat__number--limit" : "" }`}>{count}</span>
        <h2 className="second-heading">{label}</h2>
      </section>
    </div>
     
  )
}
