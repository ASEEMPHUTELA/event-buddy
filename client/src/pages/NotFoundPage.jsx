import {useNavigate} from 'react-router-dom';
import {Button} from '@mui/material';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
      <title>Page Not Found</title>
      <div className="bg-white p-10 rounded-lg shadow-md text-center max-w-md w-full">
        <h1 className="text-6xl font-bold text-[#2e45a8] mb-4">404</h1>
        <p className="text-lg text-gray-700 mb-6">
          Oops! The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button
          onClick={() => navigate('/')}
          variant='contained'
          sx={{
            'textTransform': 'none',
            'backgroundColor': '#2e45a8',
            '&:hover': {
              backgroundColor: 'blue',
            },
          }}
        >
      Go to Home
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
