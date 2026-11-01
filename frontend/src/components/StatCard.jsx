function StatCard({ title, value, tone }) {
  return (
    <article className={`stat-card stat-${tone}`}>
      <p>{title}</p>
      <strong>{value}</strong>
    </article>
  );
}

export default StatCard;