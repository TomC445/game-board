import { nhost } from '@/lib/nhost'

type Movie = {
  title: string
  director: string
  release_year: number
  genre: string
  rating: number
}

async function getMovies(): Promise<Movie[]> {
  const resp = await nhost.graphql.request({
    query: `query GetMovies {
      movies {
        title
        director
        release_year
        genre
        rating
      }
    }`,
  })
  return (resp.body.data as { movies: Movie[] })?.movies ?? []
}

export default async function Home() {
  const movies = await getMovies()

  return (
    <div>
      <h1>Movies</h1>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Director</th>
            <th>Release Year</th>
            <th>Genre</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {movies.map((movie, index) => (
            <tr key={index}>
              <td>{movie.title}</td>
              <td>{movie.director}</td>
              <td>{movie.release_year}</td>
              <td>{movie.genre}</td>
              <td>{movie.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
