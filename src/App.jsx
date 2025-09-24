import React, { useState } from 'react';
import {
  RyThemeProvider,
  RyButton,
  RyTextField,
  RyCard,
  RyDialog,
  RySelect,
  RyAlert,
  RyChip,
  RyDataGrid,
  RyTypography,
  RyBox,
  Container,
  Grid,
  Paper,
  Switch,
  FormControlLabel,
  RyAddIcon,
  RyDeleteIcon,
  RyEditIcon,
} from './index.js';

const demoData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Moderator' },
];

const columns = [
  { field: 'name', headerName: 'Name' },
  { field: 'email', headerName: 'Email' },
  { field: 'role', headerName: 'Role' },
];

function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [showAlert, setShowAlert] = useState(true);

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  return (
    <RyThemeProvider>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <RyTypography variant="h2" gutterBottom align="center" color="primary">
          Material-UI Red & Yellow Theme Library
        </RyTypography>
        
        <RyTypography variant="h6" gutterBottom align="center" color="text.secondary" sx={{ mb: 4 }}>
          Custom themed Material-UI components ready for your applications
        </RyTypography>

        <Grid container spacing={4}>
          {/* Buttons Section */}
          <Grid item xs={12} md={6}>
            <RyCard title="Buttons">
              <RyTypography variant="h6" gutterBottom>Button Components</RyTypography>
              <RyBox sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                <RyButton variant="contained" color="primary" startIcon={<RyAddIcon />}>
                  Primary
                </RyButton>
                <RyButton variant="contained" color="secondary" startIcon={<RyEditIcon />}>
                  Secondary
                </RyButton>
                <RyButton variant="outlined" color="primary">
                  Outlined
                </RyButton>
                <RyButton variant="text" color="primary">
                  Text
                </RyButton>
              </RyBox>
              
              <RyBox sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <RyButton size="small" variant="contained">Small</RyButton>
                <RyButton size="medium" variant="contained">Medium</RyButton>
                <RyButton size="large" variant="contained">Large</RyButton>
              </RyBox>
            </RyCard>
          </Grid>

          {/* Form Components */}
          <Grid item xs={12} md={6}>
            <RyCard title="Form Components">
              <RyTypography variant="h6" gutterBottom>Input Fields</RyTypography>
              <RyBox sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <RyTextField
                  label="Text Input"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  fullWidth
                />
                
                <RySelect
                  label="Select Option"
                  value={selectedValue}
                  onChange={(e) => setSelectedValue(e.target.value)}
                  options={selectOptions}
                />

                <FormControlLabel
                  control={<Switch color="primary" />}
                  label="Toggle Switch"
                />
              </RyBox>
            </RyCard>
          </Grid>

          {/* Chips */}
          <Grid item xs={12} md={6}>
            <RyCard title="Chips & Tags">
              <RyTypography variant="h6" gutterBottom>Chip Components</RyTypography>
              <RyBox sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <RyChip label="Primary Chip" color="primary" />
                <RyChip label="Secondary Chip" color="secondary" />
                <RyChip label="Default Chip" />
                <RyChip label="Deletable" color="primary" onDelete={() => {}} deleteIcon={<RyDeleteIcon />} />
                <RyChip label="Clickable" color="secondary" onClick={() => alert('Clicked!')} />
              </RyBox>
            </RyCard>
          </Grid>

          {/* Dialog */}
          <Grid item xs={12} md={6}>
            <RyCard title="Dialog Component">
              <RyTypography variant="h6" gutterBottom>Modal Dialogs</RyTypography>
              <RyButton 
                variant="contained" 
                onClick={() => setDialogOpen(true)}
                startIcon={<RyAddIcon />}
              >
                Open Dialog
              </RyButton>
              
              <RyDialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                title="Example Dialog"
                actions={
                  <RyBox sx={{ display: 'flex', gap: 1 }}>
                    <RyButton onClick={() => setDialogOpen(false)}>Cancel</RyButton>
                    <RyButton variant="contained" onClick={() => setDialogOpen(false)}>
                      Confirm
                    </RyButton>
                  </RyBox>
                }
              >
                <RyTypography>
                  This is a dialog with the red & yellow theme applied. 
                  Notice the custom styling and gradient buttons.
                </RyTypography>
              </RyDialog>
            </RyCard>
          </Grid>

          {/* Alerts */}
          <Grid item xs={12}>
            <RyCard title="Alert Components">
              <RyTypography variant="h6" gutterBottom>Alert Messages</RyTypography>
              <RyBox sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {showAlert && (
                  <RyAlert 
                    severity="success" 
                    title="Success!"
                    onClose={() => setShowAlert(false)}
                  >
                    This is a success alert with the custom theme.
                  </RyAlert>
                )}
                <RyAlert severity="error" title="Error!">
                  This is an error alert message.
                </RyAlert>
                <RyAlert severity="warning" title="Warning!">
                  This is a warning alert message.
                </RyAlert>
                <RyAlert severity="info" title="Info">
                  This is an info alert message.
                </RyAlert>
              </RyBox>
            </RyCard>
          </Grid>

          {/* Data Grid */}
          <Grid item xs={12}>
            <RyCard title="Data Grid">
              <RyTypography variant="h6" gutterBottom>Table Component</RyTypography>
              <RyDataGrid
                columns={columns}
                rows={demoData}
                sortable
              />
            </RyCard>
          </Grid>
        </Grid>

        <Paper sx={{ p: 3, mt: 4, textAlign: 'center' }}>
          <RyTypography variant="h6" gutterBottom>
            🎨 Theme Features
          </RyTypography>
          <RyTypography variant="body2" color="text.secondary">
            • Red & Yellow color scheme with gradients<br />
            • Custom button styling with shadows<br />
            • Enhanced card hover effects<br />
            • Themed form components<br />
            • Material Design principles<br />
            • Fully responsive components
          </RyTypography>
        </Paper>
      </Container>
    </RyThemeProvider>
  );
}

export default App;