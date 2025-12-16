import { useState, useEffect } from "react";
import styles from "./ModalShowtime.module.scss";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../store/stores";
import { addShowtime } from "../../store/slices/calendar";

interface ModalShowtimeProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface Movie {
  id: string;
  title: string;
  image: string;
}

export default function ModalShowtime({ open, onClose, onSuccess }: ModalShowtimeProps) {
  const [movieId, setMovieId] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [movieName, setMovieName] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [suggest, setSuggest] = useState<Movie[]>([]);
  const [focused, setForcused] = useState(false);

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    fetch("http://localhost:8080/movies")
      .then((res) => res.json())
      .then((listMovie) => setMovies(listMovie));
  }, []);

  useEffect(() => {
    const suggestList = movies.filter((m) => m.title.includes(movieName.trim().toLocaleUpperCase()));
    setSuggest(suggestList);
    const movie = movies.find((m) => m.title === movieName.toUpperCase());
    setMovieId(movie ? movie.id : "");
  }, [movieName]);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!movieId) {
      toast.warning("Vui lòng nhập Đúng tên phim");
      return;
    }

    if (!day) {
      toast.warning("Vui lòng chọn Ngày chiếu");
      return;
    }

    if (!time) {
      toast.warning("Vui lòng chọn giờ chiếu");
      return;
    }

    const payload = {
      movie_id: movieId,
      day,
      time,
      created_at: new Date().toISOString().split("T")[0],
    };

    try {
      await dispatch(addShowtime(payload)).unwrap();

      onSuccess();
      onClose();
      toast.success("Thêm thành công!");
      setDay("");
      setTime("");
      setMovieId("");
      setMovieName("");
    } catch (err) {
      console.log(err);
      toast.error("Thêm mới thất bại");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>Thêm lịch chiếu</h3>

        <div className={styles.formGroup}>
          <label>Tên phim: #{movieId}</label>
          <input
            type="type"
            value={movieName}
            onBlur={() => {
              setTimeout(() => {
                setForcused(false);
              }, 100);
            }}
            onFocus={() => {
              setForcused(true);
            }}
            onChange={(e) => setMovieName(e.target.value)}
          />

          <ul
            style={{ display: `${movieName.length > 0 && movieId == "" && focused ? "block" : "none"} ` }}
            className={styles.suggestBox}
          >
            {suggest.map((m) => (
              <li
                key={m.id}
                onClick={() => {
                  setMovieName(m.title);
                }}
              >
                <p>{m.title}</p>
                <img src={m.image} alt={m.title} />
              </li>
            ))}
          </ul>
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
            Thêm
          </button>
        </div>
      </div>
    </div>
  );
}
