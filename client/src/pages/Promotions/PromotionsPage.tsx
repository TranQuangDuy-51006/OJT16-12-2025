import React, { useMemo } from "react";
import styles from "./promotions.module.scss";


type Promotion = {
  id: number | string;
  title: string;
  date: string;
  imageUrl: string;
  href?: string;
};

export default function PromotionsPage() {
  const promotions: Promotion[] = useMemo(
    () => [
      {
        id: 9511,
        title: "RA MẮT BỎNG MIX VỊ - GIÁ KHÔNG ĐỔI",
        date: "01/08/2025",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358729/image_ristu4.png",
        href: "/promotions/9511",
      },
      {
        id: 9501,
        title: "SIÊU ƯU ĐÃI ĐỒNG GIÁ BỎNG, NƯỚC NGÀY THỨ 3, THỨ 4",
        date: "16/07/2025",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358729/image_1_s2or8j.png",
        href: "/promotions/9501",
      },
      {
        id: 9464,
        title: "ƯU ĐÃI ĐẶC BIỆT THỨ 2 - THỨ 3 - THỨ 4 HÀNG THÁNG",
        date: "31/01/2025",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358728/image_2_yex9q9.png",
        href: "/promotions/9464",
      },
      {
        id: 9463,
        title: "BẢNG GIÁ BỎNG, NƯỚC MỚI NHẤT 2024",
        date: "31/12/2024",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358728/image_3_kjfzev.png",
        href: "/promotions/9463",
      },
      {
        id: 9462,
        title: "THẺ U22 ƯU ĐÃI GIÁ VÉ CHO HỌC SINH, SINH VIÊN 55.000Đ/VÉ 2D",
        date: "31/12/2024",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358728/image_4_x6gght.png",
        href: "/promotions/9462",
      },
      {
        id: 9428,
        title: "SPECIAL MONDAY - ĐỒNG GIÁ 50.000Đ/VÉ 2D THỨ 2 CUỐI THÁNG",
        date: "01/07/2024",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358729/image_5_hkqyme.png",
        href: "/promotions/9428",
      },
      {
        id: 9421,
        title: "SIÊU ƯU ĐÃI “PHIM THẬT HAY - COMBO THẬT ĐÃ” CHÍNH THỨC TRỞ LẠI",
        date: "05/02/2024",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358729/image_6_ojcbxp.png",
        href: "/promotions/9421",
      },
      {
        id: 9063,
        title: "Đồng giá 49k bộ phim hoạt hình “Những chú chó hoàng gia“",
        date: "04/09/2019",
        imageUrl:
          "https://res.cloudinary.com/dtv22zbpt/image/upload/v1765358729/image_7_azvki0.png",
        href: "/promotions/9063",
      },
    ],
    []
  );

  return (
    <div className={styles.ncc}>

      <main className={styles["ncc__content"]}>
        <div className={styles["ncc__container"]}>
          
          <h3 className={styles["ncc__title"]}>Khuyến mãi</h3>

          <div className={styles["ncc__grid"]}>
            {promotions.map((p) =>
              p.href ? (
                <a
                  key={p.id}
                  className={styles["ncc__card"]}
                  href={p.href}
                  aria-label={p.title}
                >
                  <div className={styles["ncc__thumb"]}>
                    <img src={p.imageUrl} alt="promotion" loading="lazy" />
                  </div>

                  <div className={styles["ncc__meta"]}>
                    <p className={styles["ncc__date"]}>{p.date}</p>
                    <h3 className={styles["ncc__cardTitle"]}>{p.title}</h3>
                  </div>
                </a>
              ) : (
                <div
                  key={p.id}
                  className={styles["ncc__card"]}
                  role="article"
                  aria-label={p.title}
                >
                  <div className={styles["ncc__thumb"]}>
                    <img src={p.imageUrl} alt="promotion" loading="lazy" />
                  </div>

                  <div className={styles["ncc__meta"]}>
                    <p className={styles["ncc__date"]}>{p.date}</p>
                    <h3 className={styles["ncc__cardTitle"]}>{p.title}</h3>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Giữ UI 2 nút */}
          <div className={styles["ncc__pager"]}>
            <button className={styles["ncc__pagerBtn"]} type="button">
              Quay lại
            </button>

            <button className={styles["ncc__pagerBtn"]} type="button">
              Tiếp theo
            </button>
          </div>

        </div>
      </main>

    </div>
  );
}
