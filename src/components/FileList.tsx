import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import IconButton from '@mui/material/IconButton';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import FileIcon from './FileIcon';
import type { DriveFile } from '../data/files';
import { recentFiles } from '../data/files';

type SortKey = 'name' | 'owner' | 'modified' | 'size';
type SortDir = 'asc' | 'desc';

export default function FileList() {
  const [selected, setSelected] = useState<string[]>([]);
  const [starred, setStarred] = useState<Set<string>>(
    new Set(recentFiles.filter((f) => f.starred).map((f) => f.id))
  );
  const [sortKey, setSortKey] = useState<SortKey>('modified');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const toggleStar = (id: string) => {
    setStarred((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === recentFiles.length) {
      setSelected([]);
    } else {
      setSelected(recentFiles.map((f) => f.id));
    }
  };

  const sortedFiles = [...recentFiles].sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1;
    if (sortKey === 'name') return a.name.localeCompare(b.name) * dir;
    if (sortKey === 'owner') return a.owner.localeCompare(b.owner) * dir;
    if (sortKey === 'modified') return a.modified.localeCompare(b.modified) * dir;
    return a.size.localeCompare(b.size) * dir;
  });

  return (
    <Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
        <Typography variant="body2" fontWeight={500} color="text.primary">
          Files
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip label="Type" variant="outlined" size="small" onClick={() => {}} />
          <Chip label="People" variant="outlined" size="small" onClick={() => {}} />
          <Chip label="Modified" variant="outlined" size="small" onClick={() => {}} />
        </Stack>
      </Stack>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox" sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <Checkbox
                  indeterminate={selected.length > 0 && selected.length < recentFiles.length}
                  checked={selected.length === recentFiles.length}
                  onChange={toggleSelectAll}
                  size="small"
                />
              </TableCell>
              <TableCell sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <TableSortLabel
                  active={sortKey === 'name'}
                  direction={sortKey === 'name' ? sortDir : 'asc'}
                  onClick={() => handleSort('name')}
                >
                  <Typography variant="caption" fontWeight={500}>Name</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <TableSortLabel
                  active={sortKey === 'owner'}
                  direction={sortKey === 'owner' ? sortDir : 'asc'}
                  onClick={() => handleSort('owner')}
                >
                  <Typography variant="caption" fontWeight={500}>Owner</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <TableSortLabel
                  active={sortKey === 'modified'}
                  direction={sortKey === 'modified' ? sortDir : 'asc'}
                  onClick={() => handleSort('modified')}
                >
                  <Typography variant="caption" fontWeight={500}>Last modified</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
                <TableSortLabel
                  active={sortKey === 'size'}
                  direction={sortKey === 'size' ? sortDir : 'asc'}
                  onClick={() => handleSort('size')}
                >
                  <Typography variant="caption" fontWeight={500}>File size</Typography>
                </TableSortLabel>
              </TableCell>
              <TableCell sx={{ borderBottom: '1px solid', borderColor: 'divider', width: 80 }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedFiles.map((file) => (
              <FileRow
                key={file.id}
                file={file}
                isSelected={selected.includes(file.id)}
                isStarred={starred.has(file.id)}
                onToggleSelect={() => toggleSelect(file.id)}
                onToggleStar={() => toggleStar(file.id)}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

interface FileRowProps {
  file: DriveFile;
  isSelected: boolean;
  isStarred: boolean;
  onToggleSelect: () => void;
  onToggleStar: () => void;
}

function FileRow({ file, isSelected, isStarred, onToggleSelect, onToggleStar }: FileRowProps) {
  return (
    <TableRow
      hover
      selected={isSelected}
      sx={{
        cursor: 'pointer',
        '& td': { borderBottom: '1px solid', borderColor: 'divider', py: 0.75 },
      }}
    >
      <TableCell padding="checkbox">
        <Checkbox size="small" checked={isSelected} onChange={onToggleSelect} />
      </TableCell>
      <TableCell>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <FileIcon type={file.type} />
          <Typography variant="body2" noWrap>
            {file.name}
          </Typography>
          {file.shared && (
            <PeopleOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          )}
        </Stack>
      </TableCell>
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {file.owner}
        </Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {file.modified}
        </Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {file.size}
        </Typography>
      </TableCell>
      <TableCell>
        <Stack direction="row" spacing={0}>
          <Tooltip title={isStarred ? 'Remove from starred' : 'Add to starred'}>
            <IconButton size="small" onClick={onToggleStar}>
              {isStarred ? (
                <StarIcon sx={{ fontSize: 18, color: '#f4b400' }} />
              ) : (
                <StarBorderIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
              )}
            </IconButton>
          </Tooltip>
          <IconButton size="small">
            <MoreVertIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Stack>
      </TableCell>
    </TableRow>
  );
}
