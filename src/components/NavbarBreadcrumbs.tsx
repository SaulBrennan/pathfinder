import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Breadcrumbs, { breadcrumbsClasses } from '@mui/material/Breadcrumbs';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';

const StyledBreadcrumbs = styled(Breadcrumbs)(({ theme }) => ({
  margin: theme.spacing(1, 0),
  [`& .${breadcrumbsClasses.separator}`]: {
    color: (theme.vars || theme).palette.action.disabled,
    margin: 1,
  },
  [`& .${breadcrumbsClasses.ol}`]: {
    alignItems: 'center',
  },
}));

interface NavbarBreadcrumbsProps {
  selectedPage: string;
  selectedAgentId?: number | null;
  selectedAgentName?: string;
}

export default function NavbarBreadcrumbs({ selectedPage, selectedAgentId, selectedAgentName }: NavbarBreadcrumbsProps) {
  const getBreadcrumbs = () => {
    // If we're viewing an agent detail, show the agent-specific breadcrumb
    if (selectedPage === 'Agent Explorer' && selectedAgentId && selectedAgentName) {
      return {
        items: [
          { text: 'Agent Explorer', isCurrent: false },
          { text: 'Overview', isCurrent: false },
          { text: selectedAgentName, isCurrent: true }
        ]
      };
    }

    // Default breadcrumbs for main pages
    switch (selectedPage) {
      case 'Overview':
        return {
          items: [
            { text: 'Overview', isCurrent: false },
            { text: 'Dashboard', isCurrent: true }
          ]
        };
      case 'Analysis':
        return {
          items: [
            { text: 'Analysis', isCurrent: false },
            { text: 'Dependency Maps', isCurrent: true }
          ]
        };
      case 'Path Proposal':
        return {
          items: [
            { text: 'Path Proposal', isCurrent: false },
            { text: 'Migration Paths', isCurrent: true }
          ]
        };
      case 'Wave Planner':
        return {
          items: [
            { text: 'Wave Planner', isCurrent: false },
            { text: 'Migration Sequencing', isCurrent: true }
          ]
        };
      case 'Costs & Benefits':
        return {
          items: [
            { text: 'Costs & Benefits', isCurrent: false },
            { text: 'TCO Analysis', isCurrent: true }
          ]
        };
      case 'Runbooks':
        return {
          items: [
            { text: 'Runbooks', isCurrent: false },
            { text: 'Execution Playbooks', isCurrent: true }
          ]
        };
      case 'Reports':
        return {
          items: [
            { text: 'Reports', isCurrent: false },
            { text: 'Progress Tracking', isCurrent: true }
          ]
        };
      case 'Inputs':
        return {
          items: [
            { text: 'Inputs', isCurrent: false },
            { text: 'Data Sources', isCurrent: true }
          ]
        };
      case 'Agent Explorer':
        return {
          items: [
            { text: 'Agent Explorer', isCurrent: false },
            { text: 'Overview', isCurrent: true }
          ]
        };
      case 'Knowledge Bases':
        return {
          items: [
            { text: 'Knowledge Bases', isCurrent: false },
            { text: 'Overview', isCurrent: true }
          ]
        };
      case 'Cost Simulator':
        return {
          items: [
            { text: 'Cost Simulator', isCurrent: false },
            { text: 'Overview', isCurrent: true }
          ]
        };
      case 'Forecast':
        return {
          items: [
            { text: 'Forecast', isCurrent: false },
            { text: 'Overview', isCurrent: true }
          ]
        };
      case 'Dashboard':
      default:
        return {
          items: [
            { text: 'Overview', isCurrent: false },
            { text: 'Dashboard', isCurrent: true }
          ]
        };
    }
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <StyledBreadcrumbs
      aria-label="breadcrumb"
      separator={<NavigateNextRoundedIcon fontSize="small" />}
    >
      {breadcrumbs.items.map((item, index) => (
        <Typography 
          key={index}
          variant="body1" 
          sx={{ 
            color: item.isCurrent ? 'text.primary' : 'text.secondary',
            fontWeight: item.isCurrent ? 600 : 400
          }}
        >
          {item.text}
        </Typography>
      ))}
    </StyledBreadcrumbs>
  );
}
