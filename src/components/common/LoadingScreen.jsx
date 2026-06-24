import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

/**
 * LoadingScreen 컴포넌트
 *
 * 사이트 진입 시 잠시 노출되는 미니멀 로딩 화면.
 * App.jsx에서 타이머로 노출 시간을 제어하며, 이 컴포넌트는 화면만 담당한다.
 *
 * Example usage:
 * <LoadingScreen />
 */
function LoadingScreen() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Stack spacing={3} alignItems="center">
        <Typography
          variant="h4"
          sx={{
            color: 'text.primary',
            letterSpacing: '0.3em',
          }}
        >
          PORTFOLIO
        </Typography>
        <CircularProgress size={28} thickness={3} sx={{ color: 'primary.light' }} />
      </Stack>
    </Box>
  );
}

export default LoadingScreen;
