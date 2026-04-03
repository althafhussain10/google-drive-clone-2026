import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Fab from '@mui/material/Fab';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import FolderOutlinedIcon from '@mui/icons-material/FolderOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import AddIcon from '@mui/icons-material/Add';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import CreateNewFolderOutlinedIcon from '@mui/icons-material/CreateNewFolderOutlined';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import SlideshowOutlinedIcon from '@mui/icons-material/SlideshowOutlined';

export const DRAWER_WIDTH = 200;

const navItems = [
  { label: 'Home', icon: <HomeOutlinedIcon /> },
  { label: 'My Drive', icon: <FolderOutlinedIcon /> },
  { label: 'Shared with me', icon: <PeopleOutlinedIcon /> },
  { label: 'Recent', icon: <AccessTimeIcon /> },
  { label: 'Starred', icon: <StarBorderIcon /> },
  { label: 'Trash', icon: <DeleteOutlineIcon /> },
  { label: 'Storage', icon: <CloudQueueIcon /> },
];

interface SidebarProps {
  selectedNav: string;
  onNavChange: (label: string) => void;
}

export default function Sidebar({ selectedNav, onNavChange }: SidebarProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  const storageUsed = 7.4;
  const storageTotal = 15;
  const storagePercent = (storageUsed / storageTotal) * 100;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          borderRight: 'none',
          bgcolor: 'background.default',
          pt: 1,
        },
      }}
    >
      <Toolbar />
      <Box sx={{ px: 2, pt: 1, pb: 2 }}>
        <Fab
          variant="extended"
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            bgcolor: 'background.paper',
            color: 'text.primary',
            boxShadow: 2,
            '&:hover': {
              bgcolor: '#edf2fc',
              boxShadow: 4,
            },
            px: 2,
            height: 56,
            borderRadius: '16px',
          }}
        >
          <AddIcon sx={{ mr: 1, color: 'text.primary' }} />
          New
        </Fab>
        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={() => setAnchorEl(null)}
          slotProps={{
            paper: {
              sx: { width: 280, mt: 1 },
            },
          }}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <CreateNewFolderOutlinedIcon color="secondary" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="New folder" />
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <FileUploadOutlinedIcon color="secondary" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="File upload" />
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <InsertDriveFileOutlinedIcon color="secondary" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Folder upload" />
          </MenuItem>
          <Divider />
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <DescriptionOutlinedIcon sx={{ color: '#4285f4' }} />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Google Docs" />
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <TableChartOutlinedIcon sx={{ color: '#0f9d58' }} />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Google Sheets" />
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: 'transparent' }}>
                <SlideshowOutlinedIcon sx={{ color: '#f4b400' }} />
              </Avatar>
            </ListItemAvatar>
            <ListItemText primary="Google Slides" />
          </MenuItem>
        </Menu>
      </Box>

      <List sx={{ px: 0 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.label}
            selected={selectedNav === item.label}
            onClick={() => onNavChange(item.label)}
          >
            <ListItemIcon sx={{ minWidth: 40, color: selectedNav === item.label ? 'inherit' : 'text.secondary' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ variant: 'body2', fontWeight: selectedNav === item.label ? 600 : 400 }}
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ px: 3, mt: 'auto', pb: 3 }}>
        <Divider sx={{ mb: 2 }} />
        <LinearProgress
          variant="determinate"
          value={storagePercent}
          sx={{
            height: 4,
            borderRadius: 2,
            bgcolor: 'divider',
            '& .MuiLinearProgress-bar': {
              borderRadius: 2,
            },
          }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          {storageUsed} GB of {storageTotal} GB used
        </Typography>
        <Button size="small" variant="outlined" sx={{ mt: 1, borderRadius: '20px' }}>
          Buy storage
        </Button>
      </Box>
    </Drawer>
  );
}
