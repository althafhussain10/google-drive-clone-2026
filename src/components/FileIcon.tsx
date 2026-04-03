import FolderIcon from '@mui/icons-material/Folder';
import DescriptionIcon from '@mui/icons-material/Description';
import TableChartIcon from '@mui/icons-material/TableChart';
import SlideshowIcon from '@mui/icons-material/Slideshow';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ImageIcon from '@mui/icons-material/Image';
import VideocamIcon from '@mui/icons-material/Videocam';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import ArchiveIcon from '@mui/icons-material/Archive';
import type { FileType } from '../data/files';
import { FILE_TYPE_COLORS } from '../data/files';

interface FileIconProps {
  type: FileType;
  size?: 'small' | 'medium' | 'large';
}

const iconMap = {
  folder: FolderIcon,
  document: DescriptionIcon,
  spreadsheet: TableChartIcon,
  presentation: SlideshowIcon,
  pdf: PictureAsPdfIcon,
  image: ImageIcon,
  video: VideocamIcon,
  audio: AudiotrackIcon,
  zip: ArchiveIcon,
};

const sizeMap = {
  small: 20,
  medium: 24,
  large: 40,
};

export default function FileIcon({ type, size = 'medium' }: FileIconProps) {
  const Icon = iconMap[type];
  const color = FILE_TYPE_COLORS[type];
  return <Icon sx={{ color, fontSize: sizeMap[size] }} />;
}
