// App shell + screen router. Gates on auth (login screen) then renders the
// sidebar + header + the active screen based on state.screen (Prompts 2 & 14).

import { useApp } from './context/AppContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Login from './screens/Login.jsx';
import Dashboard from './screens/Dashboard.jsx';
import Feed from './screens/Feed.jsx';
import NoticeDetail from './screens/NoticeDetail.jsx';
import CreateNotice from './screens/CreateNotice.jsx';
import Approvals from './screens/Approvals.jsx';
import Notifications from './screens/Notifications.jsx';
import Analytics from './screens/Analytics.jsx';
import Admin from './screens/Admin.jsx';
import Profile from './screens/Profile.jsx';

const SCREENS = {
  dashboard: Dashboard,
  feed: Feed,
  detail: NoticeDetail,
  create: CreateNotice,
  approvals: Approvals,
  notifications: Notifications,
  analytics: Analytics,
  admin: Admin,
  profile: Profile,
};

export default function App() {
  const { state } = useApp();

  if (!state.authed) return <Login />;

  const Screen = SCREENS[state.screen] || Dashboard;

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header />
        <div className="content">
          <Screen />
        </div>
      </div>
    </div>
  );
}
