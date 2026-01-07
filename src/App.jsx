import React, {
  useReducer,
  useRef,
  useContext,
  useMemo,
  useCallback,
  useEffect,
  useState
} from "react";
import { movieReducer } from "./reducer/movieReducer";
import { ThemeContext } from "./context/ThemeContext";

const App = () => {
  const [movies, dispatch] = useReducer(movieReducer, []);
  const inputRef = useRef();
  const { dark, toggleTheme } = useContext(ThemeContext);
  const [title, setTitle] = useState("");

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addMovie = useCallback(() => {
    if (!title.trim()) return;
    dispatch({ type: "ADD", payload: title });
    setTitle("");
    inputRef.current.focus();
  }, [title]);

  const toggleWatched = useCallback((id) => {
    dispatch({ type: "TOGGLE", payload: id });
  }, []);

  const removeMovie = useCallback((id) => {
    dispatch({ type: "REMOVE", payload: id });
  }, []);

  const stats = useMemo(() => {
    const watched = movies.filter(m => m.watched).length;
    return {
      total: movies.length,
      watched
    };
  }, [movies]);

  return (
    <div className={`min-h-screen flex items-center justify-center
      ${dark ? "bg-zinc-900 text-white" : "bg-gray-100 text-black"}`}>
      
      <div className={`w-[420px] p-6 rounded-lg shadow-lg
        ${dark ? "bg-zinc-800" : "bg-white"}`}>

        <h1 className="text-2xl font-bold text-center mb-4">
          Favorite Movies
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            ref={inputRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a movie..."
            className="flex-1 px-3 py-2 rounded border text-black"
          />
          <button
            onClick={addMovie}
            className="bg-blue-600 text-white px-3 rounded"
          >
            Add
          </button>
          <button
            onClick={toggleTheme}
            className="bg-green-600 text-white px-3 rounded"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {movies.map(movie => (
          <div
            key={movie.id}
            className={`flex justify-between items-center mb-2 p-2 rounded
              ${dark ? "bg-zinc-700" : "bg-gray-100"}`}
          >
            <span className={movie.watched ? "line-through opacity-60" : ""}>
              {movie.title}
            </span>

            <div className="flex gap-2">
              <button
                onClick={() => toggleWatched(movie.id)}
                className="bg-yellow-500 text-white px-2 rounded text-sm"
              >
                {movie.watched ? "Unwatch" : "Watched"}
              </button>
              <button
                onClick={() => removeMovie(movie.id)}
                className="bg-red-500 text-white px-2 rounded text-sm"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="text-center mt-4 text-sm opacity-80">
          <p>Total Movies: {stats.total}</p>
          <p>Watched Movies: {stats.watched}</p>
        </div>
      </div>
    </div>
  );
};

export default App;
