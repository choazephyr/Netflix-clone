import dotenv from 'dotenv';

dotenv.config();

console.log("dotenv loaded MONGO_URI?", Boolean(process.env.MONGO_URI));
 
export const ENV_VARS = {
    MONGO_URI: process.env.MONGO_URI,
    PORT: process.env.PORT || 8000,
    JWT_SECRET: process.env.JWT_SECRET,
    NODE_ENV: process.env.NODE_ENV,
    TMDB_API_KEY: process.env.TMDB_API_KEY
}
