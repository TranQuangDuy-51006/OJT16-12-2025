import React from 'react';
import styles from './PaymentSuccess.module.scss';
import Header from '../../../../layouts/Header/Header';
import Footer from '../../../../layouts/Footer/Footer';

export default function PaymentSuccess() {
    return (
        <div className={styles["boder"]}>
            <Header />

            <div className={styles["successWrapper"]}>
                <div className={styles["successBox"]}>
                    
                    <div className={styles["starIcon"]}></div>

                    <h2 className={styles["successTitle"]}>Đặt vé thành công!</h2>

                    <p className={styles["successNote"]}>
                        <span className={styles["highlight"]}>Lưu ý:</span>
                        Hãy đến đúng giờ của suất chiếu và tận hưởng bộ phim
                    </p>

                    <button className={styles["homeBtn"]}>Về trang chủ</button>
                </div>
            </div>

            <Footer />
        </div>
    );
}
