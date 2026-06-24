import { useEffect, useState } from 'react';
import Fade from '@mui/material/Fade';
import LoadingScreen from './components/common/LoadingScreen.jsx';
import MainPage from './pages/MainPage.jsx';

const LOADING_DURATION_MS = 1400;

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), LOADING_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Fade in={loading} timeout={400} unmountOnExit>
        <LoadingScreen />
      </Fade>
      {!loading && (
        <Fade in timeout={600}>
          <MainPage />
        </Fade>
      )}
    </>
  );
}

export default App;
