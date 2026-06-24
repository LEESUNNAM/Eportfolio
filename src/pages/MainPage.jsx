import Box from '@mui/material/Box';
import ProfileSection from '../components/landing/ProfileSection.jsx';
import PortfolioListSection from '../components/landing/PortfolioListSection.jsx';

/**
 * MainPage 컴포넌트
 *
 * 섹션1(가상 프로필)과 섹션2(작업물 목차)를 세로로 배치하는 메인 페이지.
 *
 * Example usage:
 * <MainPage />
 */
function MainPage() {
  return (
    <Box sx={{ width: '100%' }}>
      <ProfileSection />
      <PortfolioListSection />
    </Box>
  );
}

export default MainPage;
