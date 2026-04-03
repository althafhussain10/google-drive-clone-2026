import { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { alpha, useTheme } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AppsIcon from '@mui/icons-material/Apps';
import CloudOutlinedIcon from '@mui/icons-material/CloudOutlined';
import { DRAWER_WIDTH } from './Sidebar';

export default function TopBar() {
  const theme = useTheme();
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <AppBar
      position="fixed"
      color="transparent"
      elevation={0}
      sx={{
        bgcolor: 'background.default',
        borderBottom: 'none',
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ px: { xs: 1, sm: 2 }, gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', width: DRAWER_WIDTH - 16, flexShrink: 0 }}>
          <IconButton edge="start" sx={{ mr: 1 }}>
            <CloudOutlinedIcon sx={{ color: '#5f6368', fontSize: 28 }} />
          </IconButton>
          <Typography
            variant="h6"
            noWrap
            sx={{ fontSize: '22px', color: 'text.secondary', letterSpacing: '-0.5px' }}
          >
            Drive
          </Typography>
        </Box>

        <Box
          sx={{
            flexGrow: 1,
            maxWidth: 720,
            display: 'flex',
            alignItems: 'center',
            bgcolor: searchFocused ? 'background.paper' : alpha('#e8eaed', 0.7),
            borderRadius: '28px',
            px: 1,
            height: 48,
            transition: theme.transitions.create(['background-color', 'box-shadow'], {
              duration: theme.transitions.duration.short,
            }),
            boxShadow: searchFocused ? 2 : 0,
            '&:hover': {
              bgcolor: searchFocused ? 'background.paper' : alpha('#e8eaed', 0.9),
            },
          }}
        >
          <IconButton sx={{ color: 'text.secondary' }}>
            <SearchIcon />
          </IconButton>
          <InputBase
            placeholder="Search in Drive"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            sx={{
              flex: 1,
              ml: 0.5,
              '& .MuiInputBase-input': {
                py: 1,
                fontSize: '16px',
              },
            }}
          />
          <IconButton sx={{ color: 'text.secondary' }}>
            <TuneIcon />
          </IconButton>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title="Support">
            <IconButton>
              <HelpOutlineIcon sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Settings">
            <IconButton>
              <SettingsOutlinedIcon sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Apps">
            <IconButton>
              <AppsIcon sx={{ color: 'text.secondary' }} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Account">
            <IconButton sx={{ ml: 0.5 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#1a73e8', fontSize: 14 }}>J</Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
