import { Link } from "react-router-dom";
import styles from "./Festival.module.scss";

export default function Festival() {
    const films = [
        {
            img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
            title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
            desc: "Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF)...",
            time: "14:57 12/11/2024",
        },
        // ... giữ nguyên danh sách
    ];

    return (
        <div>

            {/* Banner đầu trang */}
            <img
                src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765356837/Festival_1_opwyz5.png"
                alt="Festival Banner"
                className={styles["festival-banner"]}
            />

            {/* Danh sách phim */}
            <div className={styles["film-list"]}>
                {films.map((f, i) => (
                    <div className={styles["film-item"]} key={i}>
                        
                        <Link to={`/festivalDetail/${i}`}>
                            <img
                                className={styles["film-thumb"]}
                                src={f.img}
                                alt={f.title}
                            />
                        </Link>

                        <div className={styles["film-content"]}>
                            <div className={styles["film-header"]}>
                                <Link to={`/festivalDetail/${i}`}>
                                    <h3 className={styles["film-title"]}>{f.title}</h3>
                                </Link>
                                <span className={styles["film-time"]}>{f.time}</span>
                            </div>

                            <p className={styles["film-desc"]}>{f.desc}</p>
                        </div>
                    </div>
                ))}

                {/* Pagination buttons */}
                <div className={styles["pagination"]}>
                    <button className={styles["btn-outline"]}>Quay lại</button>
                    <button className={styles["btn-primary"]}>Tiếp theo</button>
                </div>
            </div>

        </div>
    );
}
