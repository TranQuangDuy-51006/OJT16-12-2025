import { useEffect, useState } from "react";
import styles from "./ModalShowtime.module.scss";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/stores";
import { updateShowtime } from "../../store/slices/calendar";

interface Movie {
  id: string;
  title: string;
  image: string;
}

interface Showtime {
  id: string;
  movie_id: string;
  day: string;
  time: string;
}

interface ModalEditShowtimeProps {
  open: boolean;
  data: Showtime | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ModalEditShowtime({ open, data, onClose, onSuccess }: ModalEditShowtimeProps) {
  const [movieId, setMovieId] = useState("");
  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [suggest, setSuggest] = useState<Movie[]>([]);
  const [focused, setFocused] = useState(false);
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  const dispatch = useDispatch<AppDispatch>();

  // fetch movies
  useEffect(() => {
    fetch("http://localhost:8080/movies")
      .then((res) => res.json())
      .then(setMovies);
  }, []);

  // set data ban đầu khi mở modal
  useEffect(() => {
    if (data && movies.length > 0) {
      setDay(data.day);
      setTime(data.time);
      setMovieId(data.movie_id);

      const movie = movies.find((m) => m.id === data.movie_id);
      setMovieName(movie ? movie.title : "");
    }
  }, [data, movies]);

  // filter suggest + set movieId
  useEffect(() => {
    const keyword = movieName.toUpperCase();

    if (!keyword) {
      setSuggest([]);
      setMovieId("");
      return;
    }

    const list = movies.filter((m) => m.title.toUpperCase().includes(keyword));
    setSuggest(list);

    const exact = movies.find((m) => m.title.toUpperCase() === keyword);
    setMovieId(exact ? exact.id : "");
  }, [movieName, movies]);

  if (!open || !data) return null;

  const handleSubmit = async () => {
    if (!movieId) {
      toast.warning("Vui lòng nhập đúng tên phim");
      return;
    }

    if (!day || !time) {
      toast.warning("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      await dispatch(
        updateShowtime({
          id: data.id,
          movie_id: movieId,
          day,
          time,
          created_at: new Date().toISOString().split("T")[0],
        })
      ).unwrap();

      toast.success("Cập nhật lịch chiếu thành công");
      onSuccess();
      onClose();
    } catch {
      toast.error("Cập nhật thất bại");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>Sửa lịch chiếu</h3>

        <div className={styles.formGroup}>
          <label>Tên phim: #{movieId}</label>
          <input
            type="text"
            value={movieName}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => setMovieName(e.target.value)}
          />

          {focused && movieName && !movieId && (
            <ul className={styles.suggestBox}>
              {suggest.map((m) => (
                <li
                  key={m.id}
                  onMouseDown={() => {
                    setMovieName(m.title);
                    setMovieId(m.id);
                    setFocused(false);
                  }}
                >
                  <p>{m.title}</p>
                  <img src={m.image} alt={m.title} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.formGroup}>
          <label>Ngày chiếu</label>
          <input type="date" value={day} onChange={(e) => setDay(e.target.value)} />
        </div>

        <div className={styles.formGroup}>
          <label>Giờ chiếu</label>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>

        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onClose}>
            Huỷ
          </button>
          <button className={styles.submitBtn} onClick={handleSubmit}>
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
}
