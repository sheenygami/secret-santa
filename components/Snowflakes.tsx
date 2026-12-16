export default function Snowflakes() {
  return (
    <div className="snowflakes" aria-hidden="true">
      {[...Array(10)].map((_, i) => (
        <div key={i} className="snowflake">❄</div>
      ))}
    </div>
  )
}
