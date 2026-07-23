// Centralised state management — the brain of the app (Prompt 14).
// A single reducer holds every piece of UI state: auth, current screen, role,
// calendar position, filters, forms, acknowledgements and approvals. Screens
// read state via useApp() and mutate it through the exposed action creators.

import { createContext, useContext, useReducer, useMemo } from 'react';
import { NOTICES } from '../api/data/notices.js';
import { ROLE_PERMS } from '../constants/permissions.js';

const AppContext = createContext(null);

const initialForm = {
  title: '',
  body: '',
  category: 'General',
  priority: 'normal',
  pinned: false,
  submitted: false,
};

const today = new Date();

const initialState = {
  authed: false,
  userName: 'Raj',
  role: 'Director',
  screen: 'dashboard',
  notices: NOTICES,
  selectedNoticeId: null,
  calMonth: today.getMonth(),
  calYear: today.getFullYear(),
  selectedDate: null,
  sortBy: 'newest',
  filterCat: 'All',
  search: '',
  createForm: initialForm,
  approvalDecisions: {},
  acked: {},
};

// Which permission a screen requires, if any. Used by the role guard.
const SCREEN_PERM = {
  create: 'create',
  approvals: 'approve',
  analytics: 'analytics',
  admin: 'admin',
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, authed: true, role: action.role || state.role, screen: 'dashboard' };

    case 'LOGOUT':
      return { ...initialState, authed: false, notices: state.notices };

    case 'NAVIGATE':
      return { ...state, screen: action.screen };

    case 'SWITCH_ROLE': {
      const perms = ROLE_PERMS[action.role];
      let screen = state.screen;
      const need = SCREEN_PERM[screen];
      if (need && !perms[need]) screen = 'dashboard';
      return { ...state, role: action.role, screen };
    }

    case 'OPEN_NOTICE':
      return { ...state, selectedNoticeId: action.id, screen: 'detail' };

    case 'SELECT_DATE':
      return {
        ...state,
        selectedDate: state.selectedDate === action.date ? null : action.date,
        screen: 'feed',
      };

    case 'CLEAR_DATE':
      return { ...state, selectedDate: null };

    case 'CAL_PREV': {
      let m = state.calMonth - 1;
      let y = state.calYear;
      if (m < 0) { m = 11; y -= 1; }
      return { ...state, calMonth: m, calYear: y };
    }

    case 'CAL_NEXT': {
      let m = state.calMonth + 1;
      let y = state.calYear;
      if (m > 11) { m = 0; y += 1; }
      return { ...state, calMonth: m, calYear: y };
    }

    case 'CAL_TODAY': {
      const t = new Date();
      return { ...state, calMonth: t.getMonth(), calYear: t.getFullYear(), selectedDate: null };
    }

    case 'SET_FILTER':
      return { ...state, filterCat: action.cat };

    case 'SET_SORT':
      return { ...state, sortBy: action.value };

    case 'SET_SEARCH':
      return { ...state, search: action.value };

    case 'TOGGLE_ACK': {
      const isAcked = !!state.acked[action.id];
      const notices = state.notices.map((n) => {
        if (n.id !== action.id) return n;
        const delta = isAcked ? -1 : 1;
        const acked = Math.max(0, Math.min(n.total, n.acked + delta));
        return { ...n, acked };
      });
      return { ...state, notices, acked: { ...state.acked, [action.id]: !isAcked } };
    }

    case 'ADD_COMMENT': {
      const text = action.text.trim();
      if (!text) return state;
      const notices = state.notices.map((n) =>
        n.id === action.id
          ? { ...n, comments: [...n.comments, { user: state.userName, text, time: 'just now' }] }
          : n
      );
      return { ...state, notices };
    }

    case 'APPROVE_NOTICE':
      return {
        ...state,
        approvalDecisions: { ...state.approvalDecisions, [action.id]: action.decision },
      };

    case 'UPDATE_CREATE':
      return { ...state, createForm: { ...state.createForm, [action.field]: action.value } };

    case 'SUBMIT_CREATE':
      return { ...state, createForm: { ...state.createForm, submitted: true } };

    case 'RESET_CREATE':
      return { ...state, createForm: { ...initialForm } };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Action creators — the only vocabulary screens use to mutate state.
  const actions = useMemo(
    () => ({
      login: (role) => dispatch({ type: 'LOGIN', role }),
      logout: () => dispatch({ type: 'LOGOUT' }),
      navigate: (screen) => dispatch({ type: 'NAVIGATE', screen }),
      switchRole: (role) => dispatch({ type: 'SWITCH_ROLE', role }),
      openNotice: (id) => dispatch({ type: 'OPEN_NOTICE', id }),
      selectDate: (date) => dispatch({ type: 'SELECT_DATE', date }),
      clearDate: () => dispatch({ type: 'CLEAR_DATE' }),
      calPrev: () => dispatch({ type: 'CAL_PREV' }),
      calNext: () => dispatch({ type: 'CAL_NEXT' }),
      calToday: () => dispatch({ type: 'CAL_TODAY' }),
      setFilter: (cat) => dispatch({ type: 'SET_FILTER', cat }),
      setSort: (value) => dispatch({ type: 'SET_SORT', value }),
      setSearch: (value) => dispatch({ type: 'SET_SEARCH', value }),
      toggleAck: (id) => dispatch({ type: 'TOGGLE_ACK', id }),
      addComment: (id, text) => dispatch({ type: 'ADD_COMMENT', id, text }),
      approveNotice: (id, decision) => dispatch({ type: 'APPROVE_NOTICE', id, decision }),
      updateCreate: (field, value) => dispatch({ type: 'UPDATE_CREATE', field, value }),
      submitCreate: () => dispatch({ type: 'SUBMIT_CREATE' }),
      resetCreate: () => dispatch({ type: 'RESET_CREATE' }),
    }),
    []
  );

  const perms = ROLE_PERMS[state.role];
  const selectedNotice = state.notices.find((n) => n.id === state.selectedNoticeId) || null;

  const value = { state, perms, selectedNotice, ...actions };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
