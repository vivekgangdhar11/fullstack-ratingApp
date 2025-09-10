import { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Rating,
} from "@mui/material";
import { storeService } from "../services/api";

const StoreOwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);

  useEffect(() => {
    loadStoreStats();
  }, []);

  const loadStoreStats = async () => {
    try {
      const data = await storeService.getStoreStats();
      setStoreData(data);
    } catch (error) {
      console.error("Error loading store stats:", error);
    }
  };

  if (!storeData) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Loading...</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          {storeData.name}
        </Typography>
        <Typography color="textSecondary" gutterBottom>
          {storeData.address}
        </Typography>
        <Box display="flex" alignItems="center" mb={2}>
          <Typography component="legend" mr={1}>
            Average Rating:
          </Typography>
          <Rating value={storeData.averageRating} readOnly precision={0.1} />
          <Typography variant="body2" ml={1}>
            ({storeData.averageRating.toFixed(1)})
          </Typography>
        </Box>
      </Paper>

      <Typography variant="h6" gutterBottom>
        Customer Ratings
      </Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer Name</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {storeData.Ratings?.map((rating) => (
              <TableRow key={rating.id}>
                <TableCell>{rating.User.name}</TableCell>
                <TableCell>
                  <Rating value={rating.rating} readOnly />
                </TableCell>
                <TableCell>
                  {new Date(rating.createdAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default StoreOwnerDashboard;
