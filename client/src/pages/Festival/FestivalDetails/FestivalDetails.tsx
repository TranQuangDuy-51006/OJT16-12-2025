import { useParams } from "react-router-dom";
import styles from "./FestivalDetails.module.scss";

const films = [
    {
        img: "https://res.cloudinary.com/dfzpwkldb/image/upload/v1765357382/Festival_2_oki9fc.png",
        title: "Liên hoan phim Châu Âu tại Trung tâm Chiếu phim Quốc gia",
        desc: "Từ 14–27.11.2024...",
        time: "14:57 12/11/2024",
    },
    // ... giữ nguyên dữ liệu
];

export default function FestivalDetails() {
    const { id } = useParams();
    const festivalDetail = films[Number(id)];

    if (!festivalDetail) return <h2>Không có dữ liệu</h2>;

    return (
        <div>
            <div className={styles["festivalPage"]}>
                
                {/* TEXT CONTENT */}
                <div className={styles["contentWrapper"]}>
                    
                    <h2 className={styles["title"]}>
                        {festivalDetail.title}
                    </h2>

                    <p className={styles["desc"]}>
                        Từ 14–27.11.2024, Liên hoan phim Châu Âu (EUFF) bởi Phái đoàn EU tại Việt Nam...
                    </p>

                    <p className={styles["desc"]}>
                        Liên hoan phim Châu Âu năm nay sẽ trình chiếu 18 bộ phim...
                    </p>

                    <p className={styles["desc"]}>
                        Vé mời MIỄN PHÍ tại Hà Nội sẽ được phát từ ngày 05/11/2024 tại các địa điểm:
                        - Phái đoàn EU tại Việt Nam – Tầng 24, Tòa Tây...
                        - Viện Goethe Hà Nội – 56-58-60 Nguyễn Thái Học...
                    </p>

                    <p className={styles["desc"]}>
                        Mỗi khán giả được nhận bốn vé tự chọn...
                    </p>

                </div>

                {/* BANNER IMAGE */}
                <div className={styles["banner"]}>
                    <img src={festivalDetail.img} alt="European Film Festival" />
                </div>

                {/* SCHEDULE IMAGE */}
                <div className={styles["scheduleImg"]}>
                    <img src={festivalDetail.img} alt="EUFF Schedule" />
                </div>
            </div>
        </div>
    );
}
