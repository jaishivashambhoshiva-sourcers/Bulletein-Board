// Reusable month calendar (Prompt 4). Renders a 7-column grid with notice-date
// dots (coloured by highest priority), a today highlight, selectable dates and
// month navigation. Driven entirely by app state; used on both the dashboard
// (compact) and the feed (full-width).

import { useApp } from '../context/AppContext.jsx';
import { DAY_LABELS } from '../constants/categories.js';
import { getNoticeDates, pRank } from '../helpers/notice.js';
import { fmtDate, isoDate, todayIso } from '../helpers/date.js';

export default function Calendar() {
  const { state, selectDate, clearDate, calPrev, calNext, calToday } = useApp();
  const { calYear: yr, calMonth: mo, selectedDate, notices } = state;

  const nd = getNoticeDates(notices);
  const first = new Date(yr, mo, 1);
  const startDay = first.getDay();
  const daysInMonth = new Date(yr, mo + 1, 0).getDate();
  const daysInPrev = new Date(yr, mo, 0).getDate();
  const monthName = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const todayStr = todayIso();

  const cells = [];

  DAY_LABELS.forEach((d) => cells.push(<div className="cal-day-label" key={`l-${d}`}>{d}</div>));

  // Leading days from the previous month.
  for (let i = 0; i < startDay; i++) {
    const d = daysInPrev - startDay + i + 1;
    cells.push(<div className="cal-day other-month" key={`p-${i}`}>{d}</div>);
  }

  // Days of the current month.
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = isoDate(yr, mo, d);
    const dayNotices = nd[ds] || [];
    const highestP = dayNotices.length
      ? dayNotices.reduce((a, n) => (pRank(n.priority) < pRank(a) ? n.priority : a), dayNotices[0].priority)
      : '';
    let cls = 'cal-day';
    if (ds === todayStr) cls += ' today';
    if (ds === selectedDate) cls += ' selected';
    if (dayNotices.length) cls += ` has-notice p-${highestP}`;
    cells.push(
      <div className={cls} key={`d-${d}`} onClick={() => selectDate(ds)}>
        {d}
      </div>
    );
  }

  // Trailing days to complete the final week.
  const totalCells = startDay + daysInMonth;
  const rem = totalCells % 7 ? 7 - (totalCells % 7) : 0;
  for (let i = 1; i <= rem; i++) {
    cells.push(<div className="cal-day other-month" key={`n-${i}`}>{i}</div>);
  }

  return (
    <div className="cal-wrapper">
      <div className="cal-header">
        <h3>{monthName}</h3>
        <div className="cal-nav">
          <button onClick={calPrev} aria-label="Previous month"><i className="ti ti-chevron-left" /></button>
          <button onClick={calToday} aria-label="Today"><i className="ti ti-calendar-event" /></button>
          <button onClick={calNext} aria-label="Next month"><i className="ti ti-chevron-right" /></button>
        </div>
      </div>
      <div className="cal-grid">{cells}</div>
      {selectedDate && (
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: 'var(--gold)' }}>{fmtDate(selectedDate)}</span>
          <span style={{ fontSize: 11, color: 'var(--text3)', cursor: 'pointer' }} onClick={clearDate}>
            Clear filter ×
          </span>
        </div>
      )}
    </div>
  );
}
