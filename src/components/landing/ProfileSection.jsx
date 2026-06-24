import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

/**
 * ProfileSection 컴포넌트 (섹션1: 가상 프로필)
 *
 * 추후 실제 프로필 정보로 교체 가능한 placeholder 콘텐츠로 구성된 소개 섹션.
 *
 * Example usage:
 * <ProfileSection />
 */
function ProfileSection() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="sm" sx={{ px: { xs: 2, md: 3 } }}>
        <Stack spacing={{ xs: 3, md: 4 }} alignItems="center" textAlign="center">
          <Avatar
            sx={{
              width: { xs: 96, md: 120 },
              height: { xs: 96, md: 120 },
              bgcolor: 'primary.light',
            }}
          >
            <PersonOutlineIcon sx={{ fontSize: { xs: 48, md: 60 } }} />
          </Avatar>

          <Stack spacing={1} alignItems="center">
            <Typography
              variant="h2"
              sx={{ fontSize: { xs: '2rem', md: '2.5rem' }, color: 'text.primary' }}
            >
              Your Name
            </Typography>
            <Typography
              variant="h4"
              sx={{ fontSize: { xs: '1.1rem', md: '1.25rem' }, color: 'secondary.main' }}
            >
              Frontend Developer
            </Typography>
          </Stack>

          <Typography
            variant="body1"
            sx={{ color: 'text.secondary', maxWidth: 420 }}
          >
            사용자 경험을 고민하며 미니멀한 인터페이스를 만듭니다.
          </Typography>

          <Stack direction="row" spacing={1}>
            <IconButton
              href="#"
              aria-label="GitHub"
              sx={{ color: 'text.secondary' }}
            >
              <GitHubIcon />
            </IconButton>
            <IconButton
              href="#"
              aria-label="이메일"
              sx={{ color: 'text.secondary' }}
            >
              <EmailOutlinedIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default ProfileSection;
