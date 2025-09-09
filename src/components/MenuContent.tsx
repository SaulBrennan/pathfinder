
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import TimelineIcon from '@mui/icons-material/Timeline';
import RouteIcon from '@mui/icons-material/Route';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import Divider from '@mui/material/Divider';
import InputIcon from '@mui/icons-material/Input';


const mainListItems = [
  { text: 'Overview', icon: <VisibilityIcon /> },
  { text: 'Analysis', icon: <AccountTreeIcon /> },
  { text: 'Path Proposal', icon: <RouteIcon /> },
  { text: 'Wave Planner', icon: <TimelineIcon /> },
  { text: 'Costs & Benefits', icon: <TrendingUpIcon /> },
  { text: 'divider', icon: null },
  { text: 'Inputs', icon: <InputIcon /> },

];

interface MenuContentProps {
  selectedPage: string;
  setSelectedPage: (page: string) => void;
}

export default function MenuContent({ selectedPage, setSelectedPage }: MenuContentProps) {
  return (
    <Stack sx={{ flexGrow: 1, p: 1 }}>
      <List dense>
        {mainListItems.map((item, index) => {
          if (item.text === 'divider') {
            return <Divider key={index} sx={{ my: 1 }} />;
          }
          
          return (
            <ListItem key={index} disablePadding sx={{ display: 'block' }}>
              <ListItemButton 
                selected={item.text === selectedPage}
                onClick={() => setSelectedPage(item.text)}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Stack>
  );
}
