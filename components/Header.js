import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function Header() {
  return (
    <AppBar position="static" sx={{ bgcolor: '#1E3A8A' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Elegan Gallery
        </Typography>
        <Link href="/" passHref>
          <Button color="inherit">Home</Button>
        </Link>
        <Link href="/pictures" passHref>
          <Button color="inherit">Pictures</Button>
        </Link>
      </Toolbar>
    </AppBar>
  );
}