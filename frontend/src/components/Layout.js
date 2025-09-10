import { Outlet } from 'react-router-dom';
import Header from '../pages/header/header';

const Layout = () => {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
