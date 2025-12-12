
import styles from "./Payment.module.scss";

export default function Payment() {
  return (
    <div>
      <div className={styles.paymentContainer}>
        <div className={styles.leftSide}>
          <div className={styles.box}>
            <h4 className={styles.boxTitle}>Thông tin phim</h4>
            <div className={styles.rowItem}>
              <p>Phim</p>
              <p className={styles.bold}>NĂM ĐÊM KINH HOÀNG 2-T16</p>
            </div>
            <div className={styles.row2col}>
              <div className={styles.colItem}>
                <p>Ngày giờ chiếu</p>
                <p>
                  <span className={styles.time}>17:30</span> -{" "}
                  <span className={styles.bold}>10/12/2025</span>
                </p>
              </div>
              <div className={styles.colItem}>
                <p>Ghế</p>
                <p className={styles.bold}>K8, K7</p>
              </div>
            </div>
            <div className={styles.row2col}>
              <div className={styles.colItem}>
                <p>Định dạng</p>
                <p className={styles.bold}>2D</p>
              </div>
              <div className={styles.colItem}>
                <p>Phòng chiếu</p>
                <p className={styles.bold}>7</p>
              </div>
            </div>
          </div>
          <div className={styles.box}>
            <h4 className={styles.boxTitle}>Thông tin thanh toán</h4>
            <table className={styles.billTable}>
              <thead>
                <tr>
                  <th>Danh mục</th>
                  <th>Số lượng</th>
                  <th>Tổng tiền</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ghế (K8, K7)</td>
                  <td>2</td>
                  <td>180.000đ</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.rightSide}>
          <div className={styles.box}>
            <h4 className={styles.boxTitle}>Phương thức thanh toán</h4>
            <div className={styles.payMethods}>
              <label className={`${styles.method} ${styles.active}`}>
                <span className={`${styles.circle} ${styles.checkedCircle}`}></span>
                <span className={styles.methodLabel}>
                  <img
                    src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765460017/vietqr_fzncnu.svg"
                    alt="VietQR"
                    className={styles.methodIcon}
                  />
                  VietQR
                </span>
              </label>

              <label className={styles.method}>
                <span className={styles.circle}></span>
                <span className={styles.methodLabel}>
                  <img
                    src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765459826/vnpay2_ywohnt.svg"
                    alt="VNPAY"
                    className={styles.methodIcon}
                  />
                  VNPAY
                </span>
              </label>

              <label className={styles.method}>
                <span className={styles.circle}></span>
                <span className={styles.methodLabel}>
                  <img
                    src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765459994/viettel1_sf5lch.svg"
                    alt="Viettel Money"
                    className={styles.methodIcon}
                  />
                  Viettel Money
                </span>
              </label>

              <label className={styles.method}>
                <span className={styles.circle}></span>
                <span className={styles.methodLabel}>
                  <img
                    src="https://res.cloudinary.com/dfzpwkldb/image/upload/v1765460250/payoo_1_pvsgxl.svg"
                    alt="Payoo"
                    className={styles.methodIcon}
                  />
                  Payoo
                </span>
              </label>

            </div>

            {/* COST */}
            <h4 className={styles.boxTitle}>Chi phí</h4>

            <div className={styles.costRow}>
              <p>Thanh toán</p>
              <p className={styles.bold}>180.000đ</p>
            </div>

            <div className={styles.costRow}>
              <p>Phí</p>
              <p className={styles.bold}>0đ</p>
            </div>

            <div className={styles.costRow}>
              <p>Tổng cộng</p>
              <p className={styles.bold}>180.000đ</p>
            </div>

            <button className={styles.payBtn} disabled>
              Thanh toán
            </button>
            <button className={styles.backBtn}>Quay lại</button>

            <div className={styles.LuuY}>
              Lưu ý: Không mua vé cho trẻ em dưới 13 tuổi đối với các suất
              chiếu phim kết thúc sau 22h00 và không mua vé cho trẻ em dưới 16
              tuổi đối với các suất chiếu phim kết thúc sau 23h00.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
