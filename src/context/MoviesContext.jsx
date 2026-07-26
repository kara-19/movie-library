import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase';
import { createEmptyRatings } from '../utils/calculations';

const MoviesContext = createContext(null);

function mapRowToMovie(row) {
  const emptyRatings = createEmptyRatings();

  return {
    id: row.id,
    title: row.title ?? '',
    poster: row.poster ?? null,
    status: row.status ?? 'watched',
    watchDate: row.watch_date ?? null,
    addedDate: row.created_at ?? new Date().toISOString(),
    tags: Array.isArray(row.tags) ? row.tags : [],
    ratings: {
      donut: {
        values: {
          ...emptyRatings.donut.values,
          ...(row.donut_scores || {}),
        },
        comment: row.donut_comment ?? '',
      },
      blueberry: {
        values: {
          ...emptyRatings.blueberry.values,
          ...(row.blueberry_scores || {}),
        },
        comment: row.blueberry_comment ?? '',
      },
    },
  };
}

function mapMovieToInsertRow(movie) {
  const emptyRatings = createEmptyRatings();

  return {
    title: (movie.title ?? '').trim(),
    poster: movie.poster || null,
    status: movie.status ?? 'watched',
    watch_date: movie.watchDate || null,
    tags: Array.isArray(movie.tags) ? movie.tags : [],
    donut_scores: movie.ratings?.donut?.values ?? emptyRatings.donut.values,
    blueberry_scores: movie.ratings?.blueberry?.values ?? emptyRatings.blueberry.values,
    donut_comment: movie.ratings?.donut?.comment ?? '',
    blueberry_comment: movie.ratings?.blueberry?.comment ?? '',
    updated_at: new Date().toISOString(),
  };
}

export function MoviesProvider({ children }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMovies = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Не удалось загрузить фильмы из Supabase:', error);
      setMovies([]);
      setLoading(false);
      return;
    }

    setMovies((data || []).map(mapRowToMovie));
    setLoading(false);
  }, []);

  useEffect(() => {
    loadMovies();

    const channel = supabase
      .channel('movies-table-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'movies' },
        () => {
          loadMovies();
        }
      )
      .subscribe();

    const intervalId = setInterval(() => {
      loadMovies();
    }, 15000);

    return () => {
      clearInterval(intervalId);
      supabase.removeChannel(channel);
    };
  }, [loadMovies]);

  const api = useMemo(() => {
    async function addMovie(data) {
      const insertRow = mapMovieToInsertRow({
        ...data,
        ratings: createEmptyRatings(),
      });

      const { data: inserted, error } = await supabase
        .from('movies')
        .insert(insertRow)
        .select('*')
        .single();

      if (error) {
        console.error('Не удалось добавить фильм:', error);
        throw error;
      }

      const movie = mapRowToMovie(inserted);
      setMovies((prev) => [movie, ...prev.filter((item) => item.id !== movie.id)]);
      return movie;
    }

    async function updateMovie(id, updater) {
      const currentMovie = movies.find((movie) => movie.id === id);
      if (!currentMovie) return null;

      const patch = typeof updater === 'function' ? updater(currentMovie) : updater;
      const mergedMovie = {
        ...currentMovie,
        ...patch,
        ratings: patch?.ratings ?? currentMovie.ratings,
      };

      const { data: updated, error } = await supabase
        .from('movies')
        .update(mapMovieToInsertRow(mergedMovie))
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        console.error('Не удалось обновить фильм:', error);
        throw error;
      }

      const nextMovie = mapRowToMovie(updated);
      setMovies((prev) => prev.map((movie) => (movie.id === id ? nextMovie : movie)));
      return nextMovie;
    }

    async function updateRatingValue(id, personId, criterionKey, value) {
      const currentMovie = movies.find((movie) => movie.id === id);
      if (!currentMovie) return null;

      const personRatings = currentMovie.ratings?.[personId] || { values: {}, comment: '' };

      const nextMovie = {
        ...currentMovie,
        ratings: {
          ...currentMovie.ratings,
          [personId]: {
            ...personRatings,
            values: {
              ...personRatings.values,
              [criterionKey]: value,
            },
          },
        },
      };

      const { data: updated, error } = await supabase
        .from('movies')
        .update(mapMovieToInsertRow(nextMovie))
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        console.error('Не удалось обновить оценку:', error);
        throw error;
      }

      const movie = mapRowToMovie(updated);
      setMovies((prev) => prev.map((item) => (item.id === id ? movie : item)));
      return movie;
    }

    async function updateComment(id, personId, comment) {
      const currentMovie = movies.find((movie) => movie.id === id);
      if (!currentMovie) return null;

      const personRatings = currentMovie.ratings?.[personId] || { values: {}, comment: '' };

      const nextMovie = {
        ...currentMovie,
        ratings: {
          ...currentMovie.ratings,
          [personId]: {
            ...personRatings,
            comment,
          },
        },
      };

      const { data: updated, error } = await supabase
        .from('movies')
        .update(mapMovieToInsertRow(nextMovie))
        .eq('id', id)
        .select('*')
        .single();

      if (error) {
        console.error('Не удалось обновить комментарий:', error);
        throw error;
      }

      const movie = mapRowToMovie(updated);
      setMovies((prev) => prev.map((item) => (item.id === id ? movie : item)));
      return movie;
    }

    async function deleteMovie(id) {
      const { error } = await supabase.from('movies').delete().eq('id', id);

      if (error) {
        console.error('Не удалось удалить фильм:', error);
        throw error;
      }

      setMovies((prev) => prev.filter((movie) => movie.id !== id));
    }

    function getMovieById(id) {
      return movies.find((movie) => movie.id === id) || null;
    }

    async function replaceAllMovies(newMovies) {
      const safeMovies = Array.isArray(newMovies) ? newMovies : [];

      const { error: deleteError } = await supabase
        .from('movies')
        .delete()
        .neq('id', '00000000-0000-0000-0000-000000000000');

      if (deleteError) {
        console.error('Не удалось очистить таблицу movies:', deleteError);
        throw deleteError;
      }

      if (safeMovies.length > 0) {
        const rows = safeMovies.map(mapMovieToInsertRow);

        const { data, error } = await supabase
          .from('movies')
          .insert(rows)
          .select('*');

        if (error) {
          console.error('Не удалось заменить библиотеку:', error);
          throw error;
        }

        setMovies((data || []).map(mapRowToMovie));
      } else {
        setMovies([]);
      }
    }

    return {
      movies,
      loading,
      addMovie,
      updateMovie,
      updateRatingValue,
      updateComment,
      deleteMovie,
      getMovieById,
      replaceAllMovies,
      refreshMovies: loadMovies,
    };
  }, [movies, loading, loadMovies]);

  return <MoviesContext.Provider value={api}>{children}</MoviesContext.Provider>;
}

export function useMovies() {
  const ctx = useContext(MoviesContext);
  if (!ctx) {
    throw new Error('useMovies должен использоваться внутри <MoviesProvider>');
  }
  return ctx;
}