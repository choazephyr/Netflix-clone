import { User } from "../models/user.model.js";
import { fetchFromTMDB } from "../services/tmdb.server.js";

export async function searchPerson(req, res) {
    const {query} = req.params;
    try {
        const response = await fetchFromTMDB(
            `https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`
        );
        if(response.results.length === 0){
            return res.status(404).send(null);
        } 

        const first = response.results[0];

        await User.findOneAndUpdate(
            {
                _id: req.user._id,
                searchHistory: { $not: { $elemMatch: { id: first.id, searchType: "person" } } },
            },
            {
                $push: {
                searchHistory: {
                    id: first.id,
                    image: first.profile_path,
                    title: first.name,
                    searchType: "person",
                    createdAt: new Date(),
                },
                },
            }
        );
        res.status(200).json({
            success: true,
            content: response.results
        });
        
    } catch (error) {
        console.log("Error in searchPerson controller: ", error.message);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
export async function searchMovie(req, res) {
    const {query} = req.params;
    try {
        const response = await fetchFromTMDB(
            `https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`
        );
        if(response.results.length === 0){
            return res.status(404).send(null);
        } 

        const first = response.results[0];

        await User.findOneAndUpdate(
            {
                _id: req.user._id,
                searchHistory: { $not: { $elemMatch: { id: first.id, searchType: "movie" } } },
            },
            {
                $push: {
                searchHistory: {
                    id: first.id,
                    image: first.poster_path,
                    title: first.title,
                    searchType: "movie",
                    createdAt: new Date(),
                },
                },
            }
        );
        res.status(200).json({
            success: true,
            content: response.results
        });
        
    } catch (error) {
        console.log("Error in searchMovie controller: ", error.message);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
export async function searchTv(req, res) {
    const {query} = req.params;
    try {
        const response = await fetchFromTMDB(
            `https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=1`
        );
        if(response.results.length === 0){
            return res.status(404).send(null);
        } 

        const first = response.results[0];

        await User.findOneAndUpdate(
            {
                _id: req.user._id,
                searchHistory: { $not: { $elemMatch: { id: first.id, searchType: "tv" } } },
            },
            {
                $push: {
                searchHistory: {
                    id: first.id,
                    image: first.poster_path,
                    title: first.name,
                    searchType: "tv",
                    createdAt: new Date(),
                },
                },
            }
        );

        res.status(200).json({
            success: true,
            content: response.results
        });
        
    } catch (error) {
        console.log("Error in searchTv controller: ", error.message);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

export async function getSearchHistory(req, res) {
    try {
        res.status(200).json({
            success: true,
            content: req.user.searchHistory
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

export async function removeItemFromSearchHistory(req, res) {
    let {id} = req.params; // string, but in db kept in int
    id = parseInt(id);
    try {
        await User.findByIdAndUpdate(req.user._id, {
            $pull:{
                searchHistory:{id: id,}
            },
        });
        res.status(200).json({
            success: true,
            message: "Item removed from search history"
        })
    } catch (error) {
        console.log("Error in removeItemFromSearchHistory controller: ", error.message);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}