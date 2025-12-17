import express from 'express';
import { 
    getTrendingMovie, 
    getMovieTrailers, 
    getMovieDetails, 
    getSimilarMovies, 
    getMoviesByCategory 
} from '../controllers/movie.controller.js';

const router = express.Router();

router.get("/trending", getTrendingMovie);
router.get("/:id/trailers", getMovieTrailers);
router.get("/:id/details", getMovieDetails);
router.get("/:id/similar", getSimilarMovies);

// popular, top_rated, upcoming, now_playing
router.get("/:category", getMoviesByCategory);

export default router; 
// router is default export of this module
// so when import, can use any name to import 