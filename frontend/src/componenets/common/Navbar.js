import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem,
  Avatar, Box, Drawer, List, ListItem, ListItemText, ListItemIcon,
  Chip, useTheme, useMediaQuery, Divider, Dialog, DialogTitle,
  DialogContent, DialogActions, TextField, Stack, InputAdornment
} from '@mui/material';
import {
  FlightTakeoff, Hotel, Luggage, Menu as MenuIcon,
  AccountCircle, BookOnline, AdminPanelSettings, Logout, Person,
  Calculate, Add, DeleteOutline
} from '@mui/icons-material';
import { logoutUser } from '../../features/authSlice';
import { showNotification } from '../../features/uiSlice';
import TravelChatbot from './TravelChatbot';

const INITIAL_EXPENSES = [
  { id: 1, label: 'Transport', amount: '' },
  { id: 2, label: 'Accommodation', amount: '' },
  { id: 3, label: 'Food', amount: '' },
  { id: 4, label: 'Activities', amount: '' },
];

export default function Navbar() {
  const { user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [travelers, setTravelers] = useState(1);

  const totalBudget = expenses.reduce((total, expense) => total + (Number(expense.amount) || 0), 0);
  const perTraveler = totalBudget / Math.max(1, Number(travelers) || 1);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    dispatch(showNotification({ type: 'success', message: 'Logged out successfully' }));
    navigate('/');
    setAnchorEl(null);
  };

  const updateExpense = (id, field, value) => {
    setExpenses(current => current.map(expense => expense.id === id ? { ...expense, [field]: value } : expense));
  };

  const navLinks = [
    { label: 'Flights', icon: <FlightTakeoff fontSize="small" />, path: '/search?type=flight' },
    { label: 'Hotels', icon: <Hotel fontSize="small" />, path: '/hotels' },
    { label: 'Packages', icon: <Luggage fontSize="small" />, path: '/packages' },
  ];

  return (
    <>
      <AppBar position="sticky" elevation={0}
        sx={{ background: 'linear-gradient(135deg, #1F4E79 0%, #2E75B6 100%)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', px: { xs: 2, md: 4 } }}>
          {/* Logo */}
          <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', mr: 4 }}>
            <FlightTakeoff sx={{ color: '#F39C12', fontSize: 32, mr: 1 }} />
            <Typography variant="h6" sx={{ color: '#fff', fontWeight: 800, letterSpacing: '-0.5px' }}>
              Travel<span style={{ color: '#F39C12' }}>MS</span>
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 1, flexGrow: 1 }}>
              {navLinks.map(link => (
                <Button key={link.label} component={Link} to={link.path}
                  startIcon={link.icon}
                  sx={{ color: 'rgba(255,255,255,0.9)', '&:hover': { color: '#F39C12', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                  {link.label}
                </Button>
              ))}
              <Button startIcon={<Calculate fontSize="small" />} onClick={() => setBudgetOpen(true)}
                sx={{ color: 'rgba(255,255,255,0.9)', '&:hover': { color: '#F39C12', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                Trip Budget
              </Button>
            </Box>
          )}

          <Box sx={{ flexGrow: isMobile ? 1 : 0 }} />

          {/* Auth section */}
          {user ? (
            <>
              <Chip label={user.role.toUpperCase()} size="small"
                sx={{ bgcolor: 'rgba(243,156,18,0.2)', color: '#F39C12', border: '1px solid #F39C12', mr: 1, fontWeight: 700, display: { xs: 'none', sm: 'flex' } }} />
              <IconButton onClick={e => setAnchorEl(e.currentTarget)} sx={{ p: 0.5 }}>
                <Avatar sx={{ bgcolor: '#F39C12', width: 36, height: 36, fontSize: 14, fontWeight: 700 }}>
                  {user.name?.[0]?.toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}
                PaperProps={{ sx: { mt: 1, minWidth: 200, borderRadius: 2 } }}>
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="subtitle2" fontWeight={700}>{user.name}</Typography>
                  <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }}>
                  <Person fontSize="small" sx={{ mr: 1 }} /> Profile
                </MenuItem>
                <MenuItem onClick={() => { navigate('/my-bookings'); setAnchorEl(null); }}>
                  <BookOnline fontSize="small" sx={{ mr: 1 }} /> My Bookings
                </MenuItem>
                {user.role === 'admin' && (
                  <MenuItem onClick={() => { navigate('/admin'); setAnchorEl(null); }}>
                    <AdminPanelSettings fontSize="small" sx={{ mr: 1 }} /> Admin Panel
                  </MenuItem>
                )}
                <Divider />
                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <Logout fontSize="small" sx={{ mr: 1 }} /> Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button component={Link} to="/login" variant="outlined"
                sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.5)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}>
                Login
              </Button>
              <Button component={Link} to="/register" variant="contained"
                sx={{ bgcolor: '#F39C12', '&:hover': { bgcolor: '#e08e0b' }, color: '#fff', display: { xs: 'none', sm: 'flex' } }}>
                Register
              </Button>
            </Box>
          )}

          {/* Mobile menu */}
          {isMobile && (
            <IconButton sx={{ color: '#fff', ml: 1 }} onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>

        {/* Mobile Drawer */}
        <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width: 260, pt: 2 }}>
            <List>
              {navLinks.map(link => (
                <ListItem key={link.label} button component={Link} to={link.path} onClick={() => setDrawerOpen(false)}>
                  <ListItemIcon>{link.icon}</ListItemIcon>
                  <ListItemText primary={link.label} />
                </ListItem>
              ))}
              <ListItem button onClick={() => { setDrawerOpen(false); setBudgetOpen(true); }}>
                <ListItemIcon><Calculate /></ListItemIcon>
                <ListItemText primary="Trip Budget Planner" />
              </ListItem>
            </List>
          </Box>
        </Drawer>
      </AppBar>

      <Dialog open={budgetOpen} onClose={() => setBudgetOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 800 }}>🧮 Trip Budget Planner</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
            Estimate your trip costs and see the cost per traveler.
          </Typography>
          <TextField
            label="Number of travelers"
            type="number"
            value={travelers}
            onChange={event => setTravelers(Math.max(1, Number(event.target.value) || 1))}
            inputProps={{ min: 1, step: 1 }}
            fullWidth
            sx={{ mb: 2 }}
          />
          <Stack spacing={1.5}>
            {expenses.map(expense => (
              <Stack key={expense.id} direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems="center">
                <TextField
                  label="Expense"
                  value={expense.label}
                  onChange={event => updateExpense(expense.id, 'label', event.target.value)}
                  fullWidth
                />
                <TextField
                  label="Estimated cost"
                  type="number"
                  value={expense.amount}
                  onChange={event => updateExpense(expense.id, 'amount', event.target.value)}
                  inputProps={{ min: 0, step: 100 }}
                  fullWidth
                  InputProps={{ startAdornment: <InputAdornment position="start">₹</InputAdornment> }}
                />
                <IconButton aria-label={`Remove ${expense.label || 'expense'}`} color="error"
                  onClick={() => setExpenses(current => current.filter(item => item.id !== expense.id))}
                  disabled={expenses.length === 1}>
                  <DeleteOutline />
                </IconButton>
              </Stack>
            ))}
          </Stack>
          <Button startIcon={<Add />} sx={{ mt: 1 }} onClick={() => setExpenses(current => [
            ...current, { id: Date.now(), label: '', amount: '' }
          ])}>
            Add expense
          </Button>
          <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: '#f0f7ff' }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography color="text.secondary">Estimated trip total</Typography>
              <Typography fontWeight={800}>₹{totalBudget.toLocaleString('en-IN')}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary">Per traveler ({travelers})</Typography>
              <Typography color="primary.main" fontWeight={800}>₹{perTraveler.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</Typography>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => { setExpenses(INITIAL_EXPENSES); setTravelers(1); }}>Reset</Button>
          <Button variant="contained" onClick={() => setBudgetOpen(false)}>Done</Button>
        </DialogActions>
      </Dialog>
      <TravelChatbot />
    </>
  );
}
