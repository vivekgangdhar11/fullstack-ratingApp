import { useState, useEffect } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  TextField,
  Box,
  Rating,
} from "@mui/material";
import { storeService } from "../services/api";
import RatingComponent from "../components/RatingComponent";
import { useAuth } from "../contexts/AuthContext";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({
    name: "",
    address: "",
  });
  const { user } = useAuth();

  useEffect(() => {
    const fetchStores = async () => {
      try {
        const data = await storeService.listStores(filters);
        setStores(data);
      } catch (error) {
        console.error("Error loading stores:", error);
      }
    };
    fetchStores();
  }, [filters]);

  const handleRatingSubmit = async () => {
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

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Search by Name"
              name="name"
              value={filters.name}
              onChange={handleFilterChange}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Search by Address"
              name="address"
              value={filters.address}
              onChange={handleFilterChange}
            />
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={3}>
        {stores.map((store) => (
          <Grid item xs={12} md={6} lg={4} key={store.id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {store.name}
                </Typography>
                <Typography color="textSecondary" gutterBottom>
                  {store.address}
                </Typography>
                <Box display="flex" alignItems="center" mb={2}>
                  <Typography component="legend">Average Rating:</Typography>
                  <Rating
                    value={store.averageRating}
                    readOnly
                    precision={0.1}
                  />
                  <Typography variant="body2" ml={1}>
                    ({store.averageRating.toFixed(1)})
                  </Typography>
                </Box>
                {user && user.role !== "STORE_OWNER" && (
                  <RatingComponent
                    storeId={store.id}
                    initialRating={store.Ratings?.[0]?.rating}
                    onRatingSubmit={handleRatingSubmit}
                  />
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default StoreList;
