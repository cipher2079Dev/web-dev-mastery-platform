import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Sidebar from './components/common/Sidebar';
import DashboardPage from './pages/DashboardPage';
import CoursesPage from './pages/CoursesPage';
import UsersPage from './pages/UsersPage';
import AnalyticsPage from './pages/AnalyticsPage';
import './styles/admin.css';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="main-content">
          <Sidebar />
          <Switch>
            <Route path="/dashboard" component={DashboardPage} />
            <Route path="/courses" component={CoursesPage} />
            <Route path="/users" component={UsersPage} />
            <Route path="/analytics" component={AnalyticsPage} />
            <Route path="/" exact component={DashboardPage} />
          </Switch>
        </div>
        <Footer />
      </div>
    </Router>
  );
};

export default App;