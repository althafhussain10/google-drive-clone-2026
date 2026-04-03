import { useState } from 'react';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';
import SuggestedFiles from './components/SuggestedFiles';
import FileList from './components/FileList';

export default function App() {
  const [selectedNav, setSelectedNav] = useState('My Drive');

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <TopBar />
      <Sidebar selectedNav={selectedNav} onNavChange={setSelectedNav} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          pt: 0,
        }}
      >
        <Toolbar />
        <SuggestedFiles />
        <FileList />
      </Box>
    </Box>
  );
}
