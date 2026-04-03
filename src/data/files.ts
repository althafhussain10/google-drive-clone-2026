export type FileType = 'folder' | 'document' | 'spreadsheet' | 'presentation' | 'pdf' | 'image' | 'video' | 'audio' | 'zip';

export interface DriveFile {
  id: string;
  name: string;
  type: FileType;
  owner: string;
  modified: string;
  size: string;
  starred: boolean;
  shared: boolean;
}

export const suggestedFiles: DriveFile[] = [
  { id: '1', name: 'Q4 Marketing Plan', type: 'document', owner: 'me', modified: 'Mar 18, 2026', size: '245 KB', starred: true, shared: true },
  { id: '2', name: 'Budget 2026', type: 'spreadsheet', owner: 'me', modified: 'Mar 17, 2026', size: '1.2 MB', starred: false, shared: true },
  { id: '3', name: 'Team Standup Notes', type: 'document', owner: 'Sarah Chen', modified: 'Mar 19, 2026', size: '89 KB', starred: false, shared: true },
  { id: '4', name: 'Product Launch Deck', type: 'presentation', owner: 'me', modified: 'Mar 15, 2026', size: '8.4 MB', starred: true, shared: false },
  { id: '5', name: 'Brand Assets', type: 'folder', owner: 'me', modified: 'Mar 10, 2026', size: '--', starred: false, shared: true },
];

export const recentFiles: DriveFile[] = [
  { id: '6', name: 'Project Roadmap', type: 'spreadsheet', owner: 'me', modified: 'Mar 20, 2026', size: '456 KB', starred: false, shared: true },
  { id: '7', name: 'Design Mockups', type: 'folder', owner: 'me', modified: 'Mar 19, 2026', size: '--', starred: true, shared: false },
  { id: '8', name: 'Client Proposal.pdf', type: 'pdf', owner: 'me', modified: 'Mar 19, 2026', size: '3.1 MB', starred: false, shared: false },
  { id: '9', name: 'Team Photo.jpg', type: 'image', owner: 'Alex Rivera', modified: 'Mar 18, 2026', size: '4.7 MB', starred: false, shared: true },
  { id: '10', name: 'Sprint Retro Notes', type: 'document', owner: 'me', modified: 'Mar 18, 2026', size: '67 KB', starred: false, shared: true },
  { id: '11', name: 'Analytics Dashboard', type: 'spreadsheet', owner: 'Jordan Lee', modified: 'Mar 17, 2026', size: '890 KB', starred: true, shared: true },
  { id: '12', name: 'Onboarding Guide', type: 'document', owner: 'me', modified: 'Mar 16, 2026', size: '156 KB', starred: false, shared: true },
  { id: '13', name: 'Product Demo.mp4', type: 'video', owner: 'me', modified: 'Mar 15, 2026', size: '245 MB', starred: false, shared: false },
  { id: '14', name: 'Meeting Recording.mp3', type: 'audio', owner: 'Sarah Chen', modified: 'Mar 14, 2026', size: '18 MB', starred: false, shared: true },
  { id: '15', name: 'Source Code.zip', type: 'zip', owner: 'me', modified: 'Mar 13, 2026', size: '52 MB', starred: false, shared: false },
  { id: '16', name: 'Invoices', type: 'folder', owner: 'me', modified: 'Mar 12, 2026', size: '--', starred: false, shared: false },
  { id: '17', name: 'Quarterly Report', type: 'presentation', owner: 'me', modified: 'Mar 11, 2026', size: '12 MB', starred: true, shared: true },
  { id: '18', name: 'API Documentation', type: 'document', owner: 'Taylor Kim', modified: 'Mar 10, 2026', size: '234 KB', starred: false, shared: true },
  { id: '19', name: 'Employee Handbook.pdf', type: 'pdf', owner: 'me', modified: 'Mar 9, 2026', size: '5.6 MB', starred: false, shared: true },
  { id: '20', name: 'Logo Variations', type: 'folder', owner: 'me', modified: 'Mar 8, 2026', size: '--', starred: false, shared: true },
];

export const FILE_TYPE_COLORS: Record<FileType, string> = {
  folder: '#5f6368',
  document: '#4285f4',
  spreadsheet: '#0f9d58',
  presentation: '#f4b400',
  pdf: '#ea4335',
  image: '#ea4335',
  video: '#ea4335',
  audio: '#f4b400',
  zip: '#5f6368',
};
