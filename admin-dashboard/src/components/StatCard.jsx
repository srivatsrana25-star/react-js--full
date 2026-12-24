import { memo } from 'react';

// memo: re-renders only when title or value changes
function StatCard({ title, value }) {
  return (
    <div className="col-12 col-md-4">
      <div className="card card-body">
        <span className="text-secondary">{title}</span>
        <strong className="fs-2">{value}</strong>
      </div>
    </div>
  );
}

export default memo(StatCard);
