import { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { userService, storeService } from "../services/api";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });
  const [newStore, setNewStore] = useState({
    name: "",
    email: "",
    address: "",
    ownerId: "",
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    loadUsers();
    loadStores();
  }, [filters]);

  const loadDashboard = async () => {
    try {
      const data = await userService.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    }
  };

  const loadUsers = async () => {
    try {
      const data = await userService.listUsers(filters);
      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
    }
  };

  const loadStores = async () => {
    try {
      const data = await storeService.listStores(filters);
      setStores(data);
    } catch (error) {
      console.error("Error loading stores:", error);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleNewStoreChange = (e) => {
    setNewStore({
      ...newStore,
      [e.target.name]: e.target.value,
    });
  };

  const handleCreateStore = async () => {
    try {
      await storeService.createStore(newStore);
      setIsDialogOpen(false);
      loadStores();
      loadDashboard();
    } catch (error) {
      console.error("Error creating store:", error);
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Total Users</Typography>
            <Typography variant="h3">{stats.totalUsers}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Total Stores</Typography>
            <Typography variant="h3">{stats.totalStores}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Total Ratings</Typography>
            <Typography variant="h3">{stats.totalRatings}</Typography>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Box sx={{ mb: 3 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setIsDialogOpen(true)}
            >
              Add New Store
            </Button>
          </Box>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Filter by Name"
                name="name"
                value={filters.name}
                onChange={handleFilterChange}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Filter by Email"
                name="email"
                value={filters.email}
                onChange={handleFilterChange}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Filter by Address"
                name="address"
                value={filters.address}
                onChange={handleFilterChange}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                select
                label="Filter by Role"
                name="role"
                value={filters.role}
                onChange={handleFilterChange}
                SelectProps={{
                  native: true,
                }}
              >
                <option value="">All</option>
                <option value="ADMIN">Admin</option>
                <option value="USER">User</option>
                <option value="STORE_OWNER">Store Owner</option>
              </TextField>
            </Grid>
          </Grid>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Rating</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.address}</TableCell>
                    <TableCell>{user.role}</TableCell>
                    <TableCell>
                      {user.role === "STORE_OWNER" &&
                        user.ownedStores?.[0]?.averageRating?.toFixed(1)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
        <DialogTitle>Add New Store</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={newStore.name}
            onChange={handleNewStoreChange}
            margin="normal"
            required
            inputProps={{ minLength: 20, maxLength: 60 }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={newStore.email}
            onChange={handleNewStoreChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Address"
            name="address"
            value={newStore.address}
            onChange={handleNewStoreChange}
            margin="normal"
            required
            multiline
            rows={3}
            inputProps={{ maxLength: 400 }}
          />
          <TextField
            fullWidth
            label="Owner ID"
            name="ownerId"
            type="number"
            value={newStore.ownerId}
            onChange={handleNewStoreChange}
            margin="normal"
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateStore} color="primary">
            Create
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;
