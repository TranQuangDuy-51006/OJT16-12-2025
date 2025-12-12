import React, { useState } from "react";
import "../NewsPage/NewsPage.scss";
import { Link } from "react-router-dom";

const newsData = [
    { date: "03/10/2024", title: "Chương trình phim kỷ niệm nhân dịp 70 năm Giải phóng Thủ đô", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435054/image_jhleqh.svg" },
    { date: "13/09/2024", title: "VUI TẾT TRUNG THU - RINH QUÀ VI VU", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435054/image_1_ftzrvb.svg" },
    { date: "09/09/2024", title: 'Chương trình "Suất chiếu đặc biệt" lần đầu tiên diễn ra tại Trung tâm Chiếu phim Quốc gia', img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435053/image_2_cwmt6h.svg" },
    { date: "04/09/2024", title: "SUẤT CHIẾU ĐẶC BIỆT - QUÀ TẶNG TƯNG BỪNG - GIÁ VÉ KHÔNG ĐỔI", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435052/image_3_ddw2tr.svg" },
    { date: "21/08/2024", title: "Đợt phim kỷ niệm 79 năm Cách Mạng Tháng Tám và Quốc Khánh", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435052/image_4_taosxa.svg" },
    { date: "04/08/2024", title: "Tuyển dụng cộng tác viên soát vé tại Trung tâm Chiếu phim Quốc gia", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435051/image_5_pq8g8y.svg" },
    { date: "16/07/2024", title: "THÔNG BÁO HOÀN THÀNH KHẢO SÁT CƠ SỞ VẬT CHẤT NĂM 2024", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435052/image_6_h7dntm.svg" },
    { date: "12/07/2024", title: "REVIEW PHIM HOẠT HÌNH HOT NHẤT - KẺ TRỘM MẶT TRĂNG 4", img: "https://res.cloudinary.com/dqsuasgcy/image/upload/v1765435051/image_7_scxgyz.svg" }
];

const NewsPage: React.FC = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="news-page">

            <div className="page-title">
                <h1>Tin tức</h1>
            </div>

            <div className="container">
                <div className="news-grid">
                 
                    {newsData.map((news, idx) => (
                        <Link to={`/news/${idx}`}key={idx} className="news-card">
                            <div className="thumb">
                                <img src={news.img} alt={news.title} />
                            </div>

                            <div className="content">
                                <span className="date">{news.date}</span>
                                <h3 className="title">{news.title}</h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="pagination">
                <button>Quay lại</button>
                <button className="next">Tiếp theo</button>
            </div>

        </div>
    );
};

export default NewsPage;