import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  RyThemeProvider,
  RyButton,
  RyTextField,
  RyCard,
  RyDataGrid,
  RyDialog,
  RySelect,
  RyAlert,
  RyChip,
  RyTypography,
  RyBox,
  Grid,
  Paper,
  RyAddIcon,
  RyEditIcon,
  RyDeleteIcon,
  RyMenuIcon,
  RyCircularProgress,
} from './'; // Import from your library's entry point

const CodeBlock = ({ children }) => (
  <pre
    style={{
      background: '#2d2d2d',
      color: '#f8f8f2',
      padding: '1rem',
      borderRadius: '8px',
      whiteSpace: 'pre-wrap',
      wordBreak: 'break-word',
    }}
  >
    <code>{children}</code>
  </pre>
);

const ComponentSection = ({ title, usage, children }) => (
  <Paper elevation={3} style={{ padding: '2rem', marginBottom: '2rem' }}>
    <RyTypography variant="h4" gutterBottom>
      {title}
    </RyTypography>
    <RyBox mb={2}>{children}</RyBox>
    <RyTypography variant="h6" gutterBottom>
      Usage
    </RyTypography>
    <CodeBlock>{usage}</CodeBlock>
  </Paper>
);

const App = () => {
  // State for interactive components
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [showAlert, setShowAlert] = useState(true);

  const selectOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const gridColumns = [
    { field: 'name', headerName: 'Name' },
    { field: 'email', headerName: 'Email' },
    { field: 'role', headerName: 'Role' },
  ];

  const gridRows = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  ];

  return (
    <RyThemeProvider>
    <RyBox sx={{ my: 4 }}>
      <RyTypography variant="h2" component="h1" gutterBottom>
        MUI Red & Yellow Style Guide
      </RyTypography>

      <ComponentSection title="Button" usage={`<RyButton variant="contained">Click Me</RyButton>`}>
        <RyButton variant="text">Text</RyButton>
        <RyButton variant="contained" sx={{ mx: 2 }}>Contained</RyButton>
        <RyButton variant="outlined">Outlined</RyButton>
        <RyButton variant="contained" disabled sx={{ ml: 2 }}>Disabled</RyButton>
      </ComponentSection>

      <ComponentSection title="TextField" usage={`<RyTextField label="Your Name" variant="outlined" />`}>
        <RyTextField 
          label="Your Name" 
          variant="outlined" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <RyTextField label="Error State" variant="outlined" error helperText="This field is required." sx={{ ml: 2 }} />
      </ComponentSection>

      <ComponentSection title="Alert" usage={`<RyAlert severity="success">This is a success alert!</RyAlert>`}>
        {showAlert && (
          <RyAlert severity="success" onClose={() => setShowAlert(false)} sx={{ mb: 1 }}>
            This is a closable success alert.
          </RyAlert>
        )}
        <RyAlert severity="warning" sx={{ mb: 1 }}>This is a warning alert.</RyAlert>
        <RyAlert severity="info" sx={{ mb: 1 }}>This is an info alert.</RyAlert>
      </ComponentSection> 

      <ComponentSection title="Chip" usage={`<RyChip label="Action" />`}>
        <RyChip label="Default" />
        <RyChip label="Primary" color="primary" sx={{ mx: 1 }} />
        <RyChip label="Secondary" color="secondary" sx={{ mr: 1 }} />
        <RyChip label="Clickable" onClick={() => {}} />
        <RyChip label="Deletable" onDelete={() => {}} sx={{ ml: 1 }} />
      </ComponentSection>

      <ComponentSection title="Icons" usage={`<RyAddIcon />`}>
        <Grid container spacing={2} alignItems="center">
          <Grid item><RyTypography>AddIcon:</RyTypography><RyAddIcon /></Grid>
          <Grid item><RyTypography>EditIcon:</RyTypography><RyEditIcon color="secondary" /></Grid>
          <Grid item><RyTypography>DeleteIcon:</RyTypography><RyDeleteIcon color="error" /></Grid>
          <Grid item><RyTypography>MenuIcon:</RyTypography><RyMenuIcon /></Grid>
        </Grid>
      </ComponentSection>

      <ComponentSection title="Progress" usage={`<RyCircularProgress />`}>
        <RyCircularProgress />
      </ComponentSection>

      <ComponentSection title="Card" usage={`<RyCard>...</RyCard>`}>
        <RyCard sx={{ minWidth: 275, p: 2 }}>
          <RyTypography>This is a simple Card component.</RyTypography>
        </RyCard>
      </ComponentSection>

      <ComponentSection title="Dialog" usage={`const [open, setOpen] = useState(false);\n\n<RyButton onClick={() => setOpen(true)}>Open</RyButton>\n<RyDialog open={open} onClose={() => setOpen(false)} title="Dialog">...</RyDialog>`}>
        <RyButton variant="contained" onClick={() => setDialogOpen(true)}>Open Dialog</RyButton>
        <RyDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Example Dialog"
          actions={
            <>
              <RyButton onClick={() => setDialogOpen(false)}>Cancel</RyButton>
              <RyButton variant="contained" onClick={() => setDialogOpen(false)}>Confirm</RyButton>
            </>
          }
        >
          <RyTypography>This is the content of the dialog.</RyTypography>
        </RyDialog>
      </ComponentSection>

      <ComponentSection title="Select" usage={`const [value, setValue] = useState('');\n\n<RySelect value={value} onChange={...} options={[...]} />`}>
        <RySelect
          label="Choose an Option"
          value={selectedValue}
          onChange={(e) => setSelectedValue(e.target.value)}
          options={selectOptions}
        />
      </ComponentSection>

      <ComponentSection title="DataGrid" usage={`<RyDataGrid columns={[...]} rows={[...]} />`}>
        <RyDataGrid
          columns={gridColumns}
          rows={gridRows}
        />
      </ComponentSection>

    </RyBox>
  </RyThemeProvider>);
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);