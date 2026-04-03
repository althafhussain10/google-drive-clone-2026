import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActionArea from '@mui/material/CardActionArea';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FileIcon from './FileIcon';
import { suggestedFiles } from '../data/files';

export default function SuggestedFiles() {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="body2" fontWeight={500} sx={{ mb: 2, color: 'text.primary' }}>
        Suggested
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            lg: 'repeat(5, 1fr)',
          },
          gap: 2,
        }}
      >
        {suggestedFiles.map((file) => (
          <Card
            key={file.id}
            variant="outlined"
            sx={{
              borderColor: 'divider',
              '&:hover': {
                bgcolor: '#f0f4f9',
              },
            }}
          >
            <CardActionArea>
              <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 0 }}>
                    <FileIcon type={file.type} />
                    <Typography variant="body2" noWrap fontWeight={500}>
                      {file.name}
                    </Typography>
                  </Stack>
                  <IconButton
                    size="small"
                    onClick={(e) => e.stopPropagation()}
                    sx={{ flexShrink: 0 }}
                  >
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </Stack>
                <Box
                  sx={{
                    mt: 2,
                    height: 120,
                    bgcolor: file.type === 'folder' ? '#e8eaed' : '#f0f4f9',
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileIcon type={file.type} size="large" />
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'block' }}>
                  {file.modified}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
