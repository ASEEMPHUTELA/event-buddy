import {useSelector} from 'react-redux';
import {Route, Routes} from 'react-router-dom';
import MainLayout from '../layout/MainLayout';
import AdminDashboard from '../pages/AdminDashboard';
import EventDetailPage from '../pages/EventDetailPage';
import EventsPage from '../pages/EventsPage';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';
import RegisterPage from '../pages/RegisterPage';
import TicketPage from '../pages/TicketPage';

const AppRoutes = () => {
  const login = useSelector((state)=> state.login.login);
  return (
    <Routes>
      <Route path='/' element={<MainLayout/>}>
        <Route index element={<HomePage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
        <Route path='/events/:id' element={<EventDetailPage/>}/>
        <Route path='/events' element={<EventsPage/>}/>
        <Route path='/ticket/:id' element={<TicketPage/>}/>
        {(login.loggedIn&& login.isAdmin) && <Route path='/admin' element={<AdminDashboard/>}/>}
        <Route path='*' element={<NotFoundPage/>} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
