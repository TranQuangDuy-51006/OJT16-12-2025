import { useState } from 'react';
import { X } from 'lucide-react';
import styles from './MovieDetail.module.scss';
import { useNavigate } from 'react-router-dom';

export default function MovieDetail() {
  //chứa id ghế đang chọn 
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const navigate = useNavigate()
  // Định nghĩa layout ghế theo ảnh
  const seatLayout = {
    A: { seats: 14, type: 'normal', start: 1 },
    B: { seats: 14, type: 'normal', start: 1 },
    C: { seats: 14, type: 'normal', start: 1 },
    D: { seats: 14, type: 'vip', start: 1, sold: [7, 8] },
    E: { seats: 14, type: 'vip', start: 1, sold: [7, 8] },
    F: { seats: 14, type: 'vip', start: 1, sold: [3, 4, 5, 6, 7, 8] },
    G: { seats: 14, type: 'vip', start: 1, sold: [7, 8, 9, 10, 14] },
    H: { seats: 14, type: 'vip', start: 1, sold: [4, 5, 9, 10] },
    I: { seats: 14, type: 'vip', start: 1, sold: [4, 5, 6, 7, 8, 9] },
    J: { seats: 14, type: 'normal', start: 1, sold: [3, 9, 10] },
    K: { seats: 12, type: 'double', start: 1, sold: [3, 4, 7, 8] }
  };

  const seatPrices: Record<string, number> = {
    normal: 45000,
    vip: 55000,
    double: 130000
  };

  const toggleSeat = (seatId: string, seatType: string, isSold: boolean) => {
    if (isSold) return;
    
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const calculateTotal = () => {
    let total = 0;
    selectedSeats.forEach(seatId => {
      const row = seatId[0];
      const rowConfig = seatLayout[row as keyof typeof seatLayout];
      if (rowConfig) {
        total += seatPrices[rowConfig.type];
      }
    });
    return total;
  };

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('vi-VN') + 'đ';
  };

  return (
    <div>
      <div className={styles["movie-page"]}>
        
        {/* Banner */}
        <div className={styles.banner}>
          <img
            src="http://apiv2.chieuphimquocgia.com.vn/Content/Images/0018945_0.jpg"
            alt="Năm đêm kinh hoàng 2"
            className={styles["banner-img"]}
          />
          <div className={styles["banner-overlay"]}></div>

          {/* Desktop content */}
          <div className={`${styles["detail-container"]} ${styles.desktop}`}>
            <div className={styles.poster}>
              <img
                //`image`
                src="http://apiv2.chieuphimquocgia.com.vn/Content/Images/0018945_0.jpg"
                alt="Poster"
              />
            </div>

            <div className={styles["movie-info"]}>
              <div className={styles["title-row"]}>
                <h3 className={styles.title}>`genre_name`</h3>
                <span className={styles.tag}>`type`</span>
              </div>

              <div className={styles.meta}>
                <p>`genre_name`</p>
              
                <p>`duration` phút</p>
                <p>Đạo diễn: `author`</p>
              </div>
              <p>Khởi chiếu: `release_date`</p>

              <p className={styles.description}>
                Tiếp nối tuyến truyện từ phần 1, NĂM ĐÊM KINH HOÀNG 2 lấy bối cảnh...
              </p>

              <p className={styles.rating}>Kiểm duyệt: T16 - dành cho người từ 16+</p>

              <div className={styles.actions}>
                <button className={styles["detail-btn"]}>Chi tiết nội dung</button>
                <button className={styles["trailer-btn"]}>Xem trailer</button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile content */}
        <div className={`${styles["detail-container"]} ${styles.mobile}`}>
          <div className={styles.poster}>
            <img
              src="http://apiv2.chieuphimquocgia.com.vn/Content/Images/0018945_0.jpg"
              alt="Poster"
            />
            <span className={styles.tag}>2D</span>
          </div>

          <div className={styles["movie-info"]}>
            <h3 className={styles.title}>CUỘC XUYÊN BIỂN GIỚI - T13</h3>

            <div className={styles.meta}>
              <p>Hài - Hàn Quốc - 113 Phút</p>
            </div>

            <p className={styles.director}>Đạo diễn: KIM Chang-ju</p>
            <p className={styles.cast}>
              Diễn viên: Ryu Seung-ryong, Jin Sun-kyu, Igor Pedroso E LIMOOS, Luis H PLUM, DE ANDEU E LIMA, 
              JB João Batista GOMES DE OLIVEIRA, Yeom Hye-ran và Có Kyoung-pyo
            </p>
            <p className={styles.premiere}>Khởi chiếu: 15/11/2024</p>

            <p className={styles.description}>
              Cuộc Xuyên Biển Giới kể về hành trình của Jin-bong (Ryu Seung-ryong) - cuỗi vô địch bẵn cung 
              Quốc gia, sau khi nghị hưu, anh đã trở thành một nhàn viên văn phòng bình thường lờ mờ trước...
            </p>

            <p className={styles.rating}>
              Kiểm duyệt: T13 - PHIM ĐƯỢC PHỔ BIẾN ĐẾN NGƯỜI XEM TỪ ĐỦ 13 TUỔI TRỞ LÊN (13+)
            </p>

            <div className={styles.actions}>
              <button className={styles["detail-btn"]}>Chi tiết nội dung</button>
              <button className={styles["trailer-btn"]}>Xem trailer</button>
            </div>
          </div>
        </div>

        {/* Lịch chiếu */}
        <div className={styles.schedule}>
          <div className={styles["date-tabs"]}>
            <button className={`${styles.tab} ${styles.active}`}>
              <p>Th. 12</p>
              <p className={styles.day}>10</p>
              <p>Thứ tư</p>
            </button>

            <button className={styles.tab}>
              <p>Th. 12</p>
              <p className={styles.day}>11</p>
              <p>Thứ năm</p>
            </button>
          </div>

          <div className={styles["time-list"]}>
            {["17:30","21:35","23:30","23:30","23:30","23:30","23:30","23:30"].map((t,i)=>(
              <button key={i} className={styles["time-item"]}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ======================= SEAT SECTION ======================= */}
      <div className={styles.seatWrapper}>
        
        {/* TOP BAR */}
        <div className={styles.topBar}>
          <div className={styles.showtime}>
            Giờ chiếu: <span>23:30</span>
          </div>

          <div className={`${styles.countdown} ${styles.desktop}`}>
            Thời gian chọn ghế: <span>09:34</span>
          </div>

          <p className={`${styles.countdown} ${styles.mobile}`}>09:34</p>
        </div>

        {/* SCREEN */}
        <div className={styles.screenBox}>
          <img
            src="https://chieuphimquocgia.com.vn/_next/image?url=%2Fimages%2Fscreen.png&w=1920&q=75"
            alt="screen"
          />
        </div>

        {/* ROOM TITLE */}
        <div className={styles.roomTitle}>Phòng chiếu số 7</div>

        {/* SEATS */}
        <div className={styles.seatContainer}>
          {Object.entries(seatLayout).map(([letter, config]) => (
            <div key={letter} className={styles.seatRow}>
              <div className={styles.rowLabel}>{letter}</div>

              <div
                className={styles.seats}
                style={{ gridTemplateColumns: `repeat(${config.seats}, 1fr)` }}
              >
                {[...Array(config.seats)].map((_, i) => {
                  const seatNum = i + config.start;
                  const seatId = `${letter}${seatNum}`;
                  const isSold = config.sold?.includes(seatNum) || false;
                  const isSelected = selectedSeats.includes(seatId);
                  
                  return (
                    <div
                      key={i}
                      className={`${styles.seat} ${styles[config.type]} ${
                        isSold ? styles.sold : ''
                      } ${isSelected ? styles.chosen : ''}`}
                      onClick={() => toggleSeat(seatId, config.type, isSold)}
                    >
                      {isSold ? (
                        <X size={16} strokeWidth={3} className={styles.soldIcon} />
                      ) : (
                        <span>{seatId}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className={styles.rowLabel}>{letter}</div>
            </div>
          ))}
        </div>

        {/* LEGEND */}
        <div className={styles.legend}>
          <div className={styles.legendItem}>
            <div className={`${styles.box} ${styles.sold}`}></div> Đã đặt
          </div>
          <div className={styles.legendItem}>
            <div className={`${styles.box} ${styles.chosen}`}></div> Ghế bạn chọn
          </div>
          <div className={styles.legendItem}>
            <div className={`${styles.box} ${styles.normal}`}></div> Ghế thường
          </div>
          <div className={styles.legendItem}>
            <div className={`${styles.box} ${styles.vip}`}></div> Ghế VIP
          </div>
          <div className={styles.legendItem}>
            <div className={`${styles.box} ${styles.double}`}></div> Ghế đôi
          </div>
        </div>

        {/* SUMMARY */}
        <div className={styles.summaryBar}>
          <div>
            <p>
              Ghế đã chọn: <span className={styles.bold}>{selectedSeats.join(', ') || 'Chưa chọn'}</span>
            </p>
            <p>
              Tổng tiền: <span className={styles.bold}>{formatCurrency(calculateTotal())}</span>
            </p>
          </div>

          <div className={styles.actions}>
            <button className={styles.backBtn}>Quay lại</button>
            <button 
              className={styles.payBtn} 
              disabled={selectedSeats.length === 0}
            >
              Thanh toán
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}