import {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigate} from 'react-router';
import MenuIcon from '@mui/icons-material/Menu';
import {Menu, MenuItem} from '@mui/material';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import {setAdminStatus, setloginStatus} from '../features/login/login';
import {checkLogin, logOut} from '../services/auth';

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const login = useSelector((state)=>state.login.login);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  useEffect(()=>{
    async function loginStatus() {
      const res = await checkLogin();
      dispatch(setloginStatus(res));
      const isAdmin = localStorage.getItem('isAdmin') === 'true';
      dispatch(setAdminStatus(isAdmin));
    }
    loginStatus();
  }, [dispatch]);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleButtonClick = (path) =>{
    setAnchorEl(null);
    navigate(`/${path}`);
  };

  const handleLogOut = async () =>{
    await logOut();
    dispatch(setloginStatus(false));
    dispatch(setAdminStatus(false));
  };

  return (
    <div>
      <AppBar component="nav" sx={{backgroundColor: 'white'}}>
        <Toolbar sx={{display: 'flex', justifyContent: 'space-between'}}>
          <Typography
            variant="h6"
            component="div"
            onClick={()=>{
              navigate('/');
            }}
            sx={{color: 'rgb(46 69 168)'}}
          >
            Eventbuddy
          </Typography>
          <div>
            <Button
              id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
              sx={{color: 'black'}}
            >
              <MenuIcon/>
            </Button>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  'aria-labelledby': 'basic-button',
                },
              }}
            >
              <MenuItem onClick={()=>{
                navigate('/events');
                handleClose();
              }}
              >Events</MenuItem>
              {login.isAdmin ?
              <MenuItem onClick={()=>{
                navigate('/admin');
                handleClose();
              }}
              >Admin Dashboard</MenuItem>:
              null
              }
              {!login.loggedIn ?
                [
                  <MenuItem key="login" onClick={() => handleButtonClick('login')}>Login</MenuItem>,
                  <MenuItem key="register" onClick={() => handleButtonClick('register')}>Register</MenuItem>,
                ]:
                <MenuItem onClick={handleLogOut}>LogOut</MenuItem>
              }
            </Menu>
          </div>

        </Toolbar>
      </AppBar>
    </div>
  );
};

export default Navbar;
