'use client'
import useGlobal from 'a/app/admin/@common/adminGlobal/useAdmin'
import React from 'react'
import { 
  Drawer, 
  List , 
  ListItem,
  ListItemButton,
  ListItemIcon, 
  ListItemText   
} from '@mui/material';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

function AdminMobileSidebar({ window }) {
    const { isShowSidebar, toggleSidebar } = useGlobal()
    const container = window !== undefined ? () => window().document.body : undefined;
    const drawerWidth = 240;

  return (
    <Drawer
            container={container}
            variant="temporary"
            open={isShowSidebar}
            onClose={toggleSidebar}
            ModalProps={{
              keepMounted: true, // Better open performance on mobile.
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              marginTop: '100px',
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
            }}
          >
           <div className='admin-sidebar'>
              <List>
                  {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
                    <ListItem key={text} disablePadding>
                      <ListItemButton>
                        <ListItemIcon>
                          {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                        </ListItemIcon>
                        <ListItemText primary={text} />
                      </ListItemButton>
                    </ListItem>
                  ))}
              </List>
          </div>
    </Drawer>
  )
}

export default AdminMobileSidebar