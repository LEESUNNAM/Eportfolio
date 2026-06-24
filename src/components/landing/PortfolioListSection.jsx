import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { customShadows } from '../../theme.js';

const PLACEHOLDER_PROJECTS = [
  {
    id: 1,
    title: 'Project 01',
    description: '프로젝트에 대한 간단한 설명이 들어갈 영역입니다.',
    tags: ['React', 'MUI'],
  },
  {
    id: 2,
    title: 'Project 02',
    description: '프로젝트에 대한 간단한 설명이 들어갈 영역입니다.',
    tags: ['Vite', 'JavaScript'],
  },
  {
    id: 3,
    title: 'Project 03',
    description: '프로젝트에 대한 간단한 설명이 들어갈 영역입니다.',
    tags: ['Design', 'UX'],
  },
  {
    id: 4,
    title: 'Project 04',
    description: '프로젝트에 대한 간단한 설명이 들어갈 영역입니다.',
    tags: ['Web', 'Frontend'],
  },
];

/**
 * PortfolioListSection 컴포넌트 (섹션2: 작업물 목차)
 *
 * Props:
 * @param {Array<{id: number, title: string, description: string, tags: string[]}>} projects - 작업물 목록 [Optional, 기본값: PLACEHOLDER_PROJECTS]
 *
 * Example usage:
 * <PortfolioListSection />
 */
function PortfolioListSection({ projects = PLACEHOLDER_PROJECTS }) {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: 'background.paper',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="md" sx={{ px: { xs: 2, md: 3 } }}>
        <Typography
          variant="h3"
          sx={{
            fontSize: { xs: '1.5rem', md: '1.75rem' },
            color: 'text.primary',
            textAlign: 'center',
            mb: { xs: 4, md: 6 },
          }}
        >
          Works
        </Typography>

        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid key={project.id} size={{ xs: 12, md: 6 }}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  boxShadow: customShadows.card,
                }}
              >
                <Stack spacing={1.5}>
                  <Typography variant="h4" sx={{ color: 'text.primary' }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {project.description}
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {project.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          bgcolor: 'background.default',
                          color: 'text.secondary',
                        }}
                      />
                    ))}
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default PortfolioListSection;
