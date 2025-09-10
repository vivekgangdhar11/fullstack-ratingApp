import { Rating as MuiRating, Box, Typography } from "@mui/material";
import { useState } from "react";
import { ratingService } from "../services/api";

const RatingComponent = ({ storeId, initialRating, onRatingSubmit }) => {
  const [rating, setRating] = useState(initialRating || 0);

  const handleRatingChange = async (event, newValue) => {
    try {
      const response = await ratingService.submitRating({
        storeId,
        rating: newValue,
      });
      setRating(newValue);
      if (onRatingSubmit) {
        onRatingSubmit(response);
      }
    } catch (error) {
      console.error("Error submitting rating:", error);
    }
  };

  return (
    <Box display="flex" alignItems="center">
      <Typography component="legend">Your Rating:</Typography>
      <MuiRating value={rating} onChange={handleRatingChange} precision={1} />
    </Box>
  );
};

export default RatingComponent;
