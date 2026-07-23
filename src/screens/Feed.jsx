// Notice feed (Prompt 5): category pills, full calendar, search + sort, and
// date-grouped notice cards. All three filters compose; sorting applies after.

import { useApp } from '../context/AppContext.jsx';
import { FILTER_CATEGORIES } from '../constants/categories.js';
import { getFilteredNotices, groupByDate } from '../helpers/notice.js';
import { fmtDate } from '../helpers/date.js';
import Calendar from '../components/Calendar.jsx';
import NoticeCard from '../components/NoticeCard.jsx';

export default function Feed() {
  const { state, setFilter, setSort, setSearch } = useApp();
  const notices = getFilteredNotices(state.notices, state);
  const groups = groupByDate(notices);

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {FILTER_CATEGORIES.map((c) => {
          const active = state.filterCat === c;
          return (
            <span
              key={c}
              className={`role-pill${active ? ' active' : ''}`}
              style={{
                color: active ? 'var(--bg)' : 'var(--gold)',
                ...(active ? { background: 'var(--gold)', borderColor: 'var(--gold)' } : {}),
              }}
              onClick={() => setFilter(c)}
            >
              {c}
            </span>
          );
        })}
      </div>

      <Calendar />

      <div style={{ display: 'flex', gap: 12, margin: '20px 0', flexWrap: 'wrap' }}>
        <input
          className="input"
          style={{ maxWidth: 320 }}
          placeholder="Search notices..."
          value={state.search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="select" value={state.sortBy} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Date: newest first</option>
          <option value="oldest">Date: oldest first</option>
          <option value="priority">Priority: highest first</option>
          <option value="comments">Most commented</option>
        </select>
      </div>

      {groups.length === 0 ? (
        <div className="empty-state">
          <i className="ti ti-notes-off" />
          <div style={{ fontSize: 15, marginBottom: 4 }}>No notices found</div>
          <div style={{ fontSize: 12 }}>Try adjusting the filters or selecting a different date.</div>
        </div>
      ) : (
        groups.map(([date, ns]) => (
          <div className="date-group" key={date}>
            <div className="date-group-header">
              <span className="date-label">{fmtDate(date)}</span>
              <span className="count">
                {ns.length} notice{ns.length > 1 ? 's' : ''}
              </span>
            </div>
            {ns.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
