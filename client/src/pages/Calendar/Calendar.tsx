
import CardCalendar from "../../components/CardCalendar/CardCalendar";
import styles from "./Calendar.module.scss";

import Footer from "../../layouts/Footer/Footer";

export default function Calendar() {
  const imgTest =
    "https://www.cgv.vn/media/catalog/product/cache/1/image/c5f0a1eff4c394a251036189ccddaacd/p/o/poster_ai_oan_trong_vuon_xuan_4_1_.jpg";
  const listDate = ["12-11-2024", "13-11-2024", "14-11-2024", "15-11-2024", "16-11-2024", "17-11-2024"];
  return (
    <div>
    
      <div style={{ backgroundColor: "#10141b" }} className={styles.container}>
        <div className={styles.flex}>
          <div className={styles.rectangle}></div> <h1>Phim đang chiếu</h1>
        </div>
        <div className={styles.flex}>
          {listDate.map((date, index) => (
            <span className={styles.dateBox}  style={{ cursor: "pointer" }} key={index}>
              {date}
            </span>
          ))}
        </div>
        <p className={styles.note}>
          Lưu ý: Khán giả dưới 13 tuổi chỉ chọn suất chiếu kết thúc trước 22h và Khán giả dưới 16 tuổi chỉ chọn suất
          chiếu kết thúc trước 23h.
        </p>
        <div className={styles.containerMovie}>
          <CardCalendar
            image={imgTest}
            category="Kinh dị"
            time={120}
            title="AI OÁN TRONG VƯỜN XUÂN-T18"
            origin="Hàn"
            releaseDate="08/11/2024"
            ageRating="T18 - Phim được phổ biến đến người xem từ đủ 18 tuổi trở lên (18+)"
            showtime={["10:00", "12:30", "15:00", "17:30"]}
            typeMovie="2D"
          />
          <CardCalendar
            image={imgTest}
            category="Kinh dị"
            time={120}
            title="ĐỪNG BUÔNG TAY-T18"
            origin="Hàn"
            releaseDate="08/11/2024"
            ageRating="T18 - Phim được phổ biến đến người xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)"
            showtime={["10:00", "12:30", "15:00", "17:30", "20:00", "22:30"]}
            typeMovie="2D"
          />
          <CardCalendar
            image={imgTest}
            category="Kinh dị"
            time={120}
            title="ĐỪNG BUÔNG TAY-T18"
            origin="Hàn"
            releaseDate="08/11/2024"
            ageRating="T18 - Phim được phổ biến đến người xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)ười xem từ đủ 18 tuổi trở lên (18+)"
            showtime={["10:00", "12:30", "15:00", "17:30", "20:00", "22:30"]}
            typeMovie="2D"
          />
        </div>
      </div>

    </div>
  );
}