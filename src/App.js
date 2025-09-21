import {useEffect} from 'react';
import MovieCard from './MovieCard';
import {useState} from 'react';
import './App.css';
import SearchIcon from './search.svg';
const API_URL= 'http://www.omdbapi.com/?i=tt3896198&apikey=7349a28a';



const App=()=>{

    const [searchTerm, setSearchTerm] = useState('');

    const [movies, setMovies] =  useState([]);

    const searchMovies = async(title) =>{
        const response= await fetch(`${API_URL}&s=${title}`);
        const data= await response.json();
        setMovies(data.Search);
    }
    useEffect(() => {
        searchMovies('Batman');
    }, []);
    return(
        <div className="app">
            <h1>Notflix</h1>
            <div className = "search">
                <input
                    placeholder = "search for movies"
                    value={searchTerm}
                    onChange={(e)=> setSearchTerm(e.target.value)}
                />
                <img
                    src={SearchIcon}
                    alt="search"
                    onClick= {()=>searchMovies(searchTerm)}
                />
            </div>
            {
                movies?.length>0
                ?(
                    <div className ="container">
                        {movies.map((movie) => (
                            <MovieCard movie= {movie}/> //dynamically looping through movies array and passing it as prop to MovieCard component
                        ))}
                    </div>
                ) :
                (
                    <div className= "empty">
                        <h2>No Movies found</h2>
                    </div>
                )
            }
            
        </div>
    );
}
export default App;