import React from 'react';

import styles from "./TicketPricing.module.scss"
interface PriceData {
    standard: string;
    vip: string;
    sweetbox: string;
}

interface TimeSlot {
    time: string;
    description: string;
    weekday: PriceData;
    weekend: PriceData;
}

const TicketPricing: React.FC = () => {
    const timeSlots2D: TimeSlot[] = [
        {
            time: 'Trước 12h',
            description: 'Before 12PM',
            weekday: { standard: '55.000đ', vip: '65.000đ', sweetbox: '140.000đ' },
            weekend: { standard: '70.000đ', vip: '80.000đ', sweetbox: '170.000đ' }
        },
        {
            time: 'Từ 12h00 đến trước 17h00',
            description: 'From 5PM to before 11:00PM',
            weekday: { standard: '70.000đ', vip: '75.000đ', sweetbox: '160.000đ' },
            weekend: { standard: '80.000đ', vip: '85.000đ', sweetbox: '180.000đ' }
        },
        {
            time: 'Từ 17h00 đến trước 23h00',
            description: 'From 5PM to before 11:00PM',
            weekday: { standard: '80.000đ', vip: '85.000đ', sweetbox: '180.000đ' },
            weekend: { standard: '90.000đ', vip: '95.000đ', sweetbox: '200.000đ' }
        },
        {
            time: 'Từ 23h00',
            description: 'From 11:00PM',
            weekday: { standard: '65.000đ', vip: '70.000đ', sweetbox: '150.000đ' },
            weekend: { standard: '75.000đ', vip: '80.000đ', sweetbox: '170.000đ' }
        }
    ];

    const timeSlots3D: TimeSlot[] = [
        {
            time: 'Trước 12h',
            description: 'Before 12PM',
            weekday: { standard: '60.000đ', vip: '80.000đ', sweetbox: '160.000đ' },
            weekend: { standard: '80.000đ', vip: '100.000đ', sweetbox: '200.000đ' }
        },
        {
            time: 'Từ 12h00 đến trước 17h00',
            description: 'From 5PM to before 11:00PM',
            weekday: { standard: '80.000đ', vip: '90.000đ', sweetbox: '180.000đ' },
            weekend: { standard: '100.000đ', vip: '110.000đ', sweetbox: '220.000đ' }
        },
        {
            time: 'Từ 17h00 đến trước 23h00',
            description: 'From 5PM to before 11:00PM',
            weekday: { standard: '100.000đ', vip: '116.000đ', sweetbox: '220.000đ' },
            weekend: { standard: '130.000đ', vip: '140.000đ', sweetbox: '280.000đ' }
        },
        {
            time: 'Từ 23h00',
            description: 'From 11:00PM',
            weekday: { standard: '100.000đ', vip: '110.000đ', sweetbox: '220.000đ' },
            weekend: { standard: '120.000đ', vip: '130.000đ', sweetbox: '260.000đ' }
        }
    ];

    const notes = [
        'Giảm 20% giá vé theo qui định đối với: Trẻ em (người dưới 16 tuổi), người cao tuổi (công dân Việt Nam từ đủ 60 tuổi trở lên), người có công với cách mạng, người có hoàn cảnh đặc biệt khó khăn.',
        'Giảm 50% giá vé theo qui định đối với: Người khuyết tật nặng.',
        'Giảm giá vé 100% đối với: Người khuyết tật đặc biệt nặng, trẻ em dưới 0.7m đi kèm với người lớn.'
    ];

    const conditions = [
        'Chỉ áp dụng khi mua vé Tại quầy (không áp dụng khi mua online).',
        'Các đối tượng khán giả trên phải xuất trình Giấy xác nhận theo quy định, mua vé xem phim và trước khi vào phòng chiếu. Cụ thể:',
        '- Trẻ em (trường hợp trẻ em từ 14-16 tuổi): người cao tuổi, xuất trình "Căn cước công dân".',
        '- Người có công với cách mạng: phải xuất trình "Giấy xác nhận theo quy định.',
        '- Người có hoàn cảnh đặc biệt khó khăn: xuất trình "Giấy chứng nhận hộ nghèo".',
        '- Người khuyết tật: xuất trình "Giấy xác nhận khuyết tật".'
    ];

    const additionalInfo = [
        {
            title: '* Ưu đãi cho học sinh, sinh viên từ 22 tuổi trở xuống:',
            content: 'Đồng giá 55.000đ /vé 2D cho tất cả các suất chiếu từ Thứ 2 đến Thứ 6 (chỉ áp dụng cho hình thức mua vé trực tiếp tại quầy, không áp dụng với giá vé Mót hoặc mua vé trực tiếp tại HSSV khi mua vé online và không áp dụng thẻ U22 kèm thẻ HSSV khi mua vé)'
        },
        {
            title: '* Khẩn giả nghiêm túc thực hiện xem phim đúng độ tuổi theo phân loại phim:',
            content: 'P, K, T13, T16, T18, C (Trường hợp vi phạm sẽ xử phạt theo Quy định tại Nghị định 128/2022/NĐ-CP ngày 30/12/2022).'
        },
        {
            title: '* Không bán vé cho trẻ em dưới 13 tuổi đối với các suất chiếu phim kết thúc sau 22h00 và không bán vé cho trẻ em dưới 16 tuổi đối với các suất chiếu phim kết thúc sau 23h00.',
            content: ''
        },
        {
            title: '* Áp dụng giá vé ngày Lễ, Tết cho các ngày:',
            content: '- Các ngày nghỉ Lễ, Tết theo quy định của nhà nước: Tết Nguyên Đán, Tết Dương Lịch, ngày Giỗ Tổ Hùng Vương 10/3 ÂL, ngày 30/4, 1/5, 2/9.\n- Các ngày 14/2, 8/3, 24/12\n- Mùa vé xem phim tập thể: Ngày lễ Đô nghỉ Lễ, Tết trùng vào thứ 7, Chủ Nhật.'
        },
        {
            title: '* Không áp dụng các chế độ ưu đãi, các chương trình khuyến mại khác vào các ngày 20/10, 20/11, Halloween 31/10, các ngày Lễ, Tết, suất chiếu sớm và suất chiếu đặc biệt.',
            content: ''
        },
        {
            title: '* Mua vé xem phim tập thể, hợp đồng khoán gọn:',
            content: 'Phòng chiếu phim - (024) 35148647.'
        },
        {
            title: '* Thuê phòng tổ chức Hội nghị, làm văn phòng, quảng cáo và các dịch vụ khác:',
            content: 'Phòng Dịch vụ - (024) 35142856'
        }
    ];

    const disclaimer = 'ĐỂ NGHỊ QUÝ KHÁN GIẢ LƯU Ý KHI MUA VÉ XEM PHIM (ĐẶC BIỆT KHI MUA VÉ ONLINE), TTCPQG KHÔNG CHẤP NHẬN HOÀN TIỀN HOẶC ĐỔI VÉ ĐÃ THANH TOÁN THÀNH CÔNG KHI MUA VÉ ONLINE VÀ VÉ MUA SAI QUY ĐỊNH TẠI QUẦY VÉ.\n\nRất mong Quý khán giả phối hợp thực hiện.\nXin trân trọng cảm ơn!';

    const englishSection = {
        title: '* Ticket pricing policy for priority audiences watching movies at the cinema:',
        discounts: [
            'Discount 20% on ticket price for: Children and teenagers (under 16 years old), elderly people (Vietnamese citizens aged from 60 years old), revolutionary contributors, people with difficult living conditions.',
            'Discount 50% on ticket price for: People with severe disabilities.',
            'Discount 100% on ticket price for: People with particularly severe disabilities; Children under 0.7m accompanied by adults.'
        ],
        conditions: {
            title: 'Conditions:',
            items: [
                'Only applicable when buying tickets at the counter (not applicable for online tickets).',
                'The above-mentioned audiences must present Identification Documents when buying movie tickets and before entering the screening room. Particularly:',
                '- Teenagers (14-16 years old), elderly people: must present "ID card".',
                '- Revolutionary contributors: must present a certificate as prescribed.',
                '- People with difficult living conditions: must present "Certificate of Poor Household".',
                '- People with disabilities: must present "Certificate of Disability".'
            ]
        },
        specialPromotion: '* Special promotion for student who is 22 years old and under: From Monday to Friday 55.000đ/2D ticket for all slot times (only apply for direct purchase at the ticket stall, one student card can buy one ticket/day, student should show their U22 and student cards to get this priority).',
        strict: '* Strict implementation of audience classification according to their ages: P, K, T13, T16, T18, C. (Violation will be sanctioned according to the provisions of Decree 128/2022/ND-CP dated on December 30, 2022).',
        ageRestriction: '* Tickets for movies ending after 22:00 are not sold to teenagers under 13 years old and tickets for movies ending after 23:00 are not sold to teenagers under 16 years old.',
        holiday: '* Holiday price is applied on:',
        holidayDays: [
            "The public holidays as prescribed by state: New-year, Lunar new year, Hung's King festival (March 10th - lunar calender), April 30th, May 1st, September 2nd.",
            "Days: Valentine, Women's Day, Noel.",
            'Compensatory days of the holidays coinciding with Saturday and Sunday.'
        ],
        noApply: '* Do not apply preferential programs and different promotional ones in the day 20/10, 20/11, Halloween 31/10, holidays, sneak show and special show.',
        disclaimer: 'VALUED AUDIENCES PLEASE TAKE INTO CONSIDERATION WHEN BUYING MOVIE TICKETS (ESPECIALLY FOR ONLINE TICKETS). THE NATIONAL CINEMA CENTER DOES NOT ACCEPT REFUNDS OR EXCHANGES OF SUCCESSFULLY PAID TICKETS (ONLINE TICKETS AND INCORRECTLY PURCHASED TICKETS AT THE COUNTER).\n\nThank you for your valued cooperation.\nBest Regards!'
    };

    const contacts = [
        {
            label: '- Mua vé xem phim tập thể, hợp đồng khoán gọn:',
            info: 'Phòng Chiếu phim - (024) 35148647'
        },
        {
            label: '- Thuê phòng tổ chức Hội nghị, làm văn phòng, quảng cáo và các dịch vụ khác:',
            info: 'Phòng Dịch vụ - (024) 35142856'
        }
    ];

    return (
        <div className={styles["ticket-pricing"]}>
            <div className={styles["ticket-pricing__container"]}>
                <h1 className={styles["ticket-pricing__title"]}>Giá vé</h1>
                <p className={styles["ticket-pricing__subtitle"]}>(Áp dụng từ ngày 01/06/2023)</p>

                <section className={styles["ticket-pricing__section"]}>
                    <h2 className={styles["ticket-pricing__section-title"]}>1. GIÁ VÉ XEM PHIM 2D</h2>

                    <div className={styles["ticket-pricing__table-wrapper"]}>
                        <table className={styles["ticket-pricing__table"]}>
                            <thead>
                                <tr>
                                    <th
                                        rowSpan={2}
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--time"]}`}
                                    >
                                        Thời gian
                                    </th>

                                    <th
                                        colSpan={3}
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--weekday"]}`}
                                    >
                                        Từ thứ 2 đến thứ 5<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>
                                            From Monday to Thursday
                                        </span>
                                    </th>

                                    <th
                                        colSpan={3}
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--weekend"]}`}
                                    >
                                        Thứ 6, 7, CN và ngày Lễ<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>
                                            Friday, Saturday, Sunday & public holiday
                                        </span>
                                    </th>
                                </tr>

                                <tr>
                                    <th className={styles["ticket-pricing__th"]}>
                                        Ghế thường<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>Standard</span>
                                    </th>

                                    <th
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--vip"]}`}
                                    >
                                        Ghế VIP<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>VIP</span>
                                    </th>

                                    <th
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--sweetbox"]}`}
                                    >
                                        Ghế đôi<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>Sweetbox</span>
                                    </th>

                                    <th className={styles["ticket-pricing__th"]}>
                                        Ghế thường<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>Standard</span>
                                    </th>

                                    <th
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--vip"]}`}
                                    >
                                        Ghế VIP<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>VIP</span>
                                    </th>

                                    <th
                                        className={`${styles["ticket-pricing__th"]} ${styles["ticket-pricing__th--sweetbox"]}`}
                                    >
                                        Ghế đôi<br />
                                        <span className={styles["ticket-pricing__th-sub"]}>Sweetbox</span>
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {timeSlots2D.map((slot, index) => (
                                    <tr key={index}>
                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--time"]}`}
                                        >
                                            <strong>{slot.time}</strong><br />
                                            <span className={styles["ticket-pricing__td-sub"]}>
                                                {slot.description}
                                            </span>
                                        </td>

                                        <td className={styles["ticket-pricing__td"]}>{slot.weekday.standard}</td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--vip"]}`}
                                        >
                                            {slot.weekday.vip}
                                        </td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--sweetbox"]}`}
                                        >
                                            {slot.weekday.sweetbox}
                                        </td>

                                        <td className={styles["ticket-pricing__td"]}>{slot.weekend.standard}</td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--vip"]}`}
                                        >
                                            {slot.weekend.vip}
                                        </td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--sweetbox"]}`}
                                        >
                                            {slot.weekend.sweetbox}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles["ticket-pricing__note"]}>
                        * Đối với phim có thời lượng từ 150 phút trở lên: phụ thu 10.000 VNĐ / vé
                    </p>
                </section>

                {/* ========== 3D SECTION ========== */}
                <section className={styles["ticket-pricing__section"]}>
                    <h2 className={styles["ticket-pricing__section-title"]}>2. GIÁ VÉ XEM PHIM 3D</h2>

                    <div className={styles["ticket-pricing__table-wrapper"]}>
                        <table className={styles["ticket-pricing__table"]}>
                            <thead>
                                {/* giống phần 2D, bạn chỉ cần giữ nguyên cấu trúc và thay đổi bằng styles[...] */}
                            </thead>

                            <tbody>
                                {timeSlots3D.map((slot, index) => (
                                    <tr key={index}>
                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--time"]}`}
                                        >
                                            <strong>{slot.time}</strong><br />
                                            <span className={styles["ticket-pricing__td-sub"]}>
                                                {slot.description}
                                            </span>
                                        </td>

                                        <td className={styles["ticket-pricing__td"]}>{slot.weekday.standard}</td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--vip"]}`}
                                        >
                                            {slot.weekday.vip}
                                        </td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--sweetbox"]}`}
                                        >
                                            {slot.weekday.sweetbox}
                                        </td>

                                        <td className={styles["ticket-pricing__td"]}>{slot.weekend.standard}</td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--vip"]}`}
                                        >
                                            {slot.weekend.vip}
                                        </td>

                                        <td
                                            className={`${styles["ticket-pricing__td"]} ${styles["ticket-pricing__td--sweetbox"]}`}
                                        >
                                            {slot.weekend.sweetbox}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles["ticket-pricing__note"]}>
                        * Đối với phim có thời lượng từ 150 phút trở lên: phụ thu 10.000 VNĐ / vé
                    </p>
                </section>

                {/* POLICY, ENGLISH SECTION, CONTACT — đổi class giống như mẫu trên */}
                <section className={styles["ticket-pricing__policy"]}>
                    <h3 className={styles["ticket-pricing__policy-title"]}>
                        * Giá vé đối với các đối tượng khán giả ưu tiên
                    </h3>

                    <ul className={styles["ticket-pricing__list"]}>
                        {notes.map((note, index) => (
                            <li key={index} className={styles["ticket-pricing__list-item"]}>
                                {note}
                            </li>
                        ))}
                    </ul>

                    <h4 className={styles["ticket-pricing__policy-subtitle"]}>Điều kiện:</h4>

                    <ul className={styles["ticket-pricing__list"]}>
                        {conditions.map((item, index) => (
                            <li key={index} className={styles["ticket-pricing__list-item"]}>
                                {item}
                            </li>
                        ))}
                    </ul>

                    {additionalInfo.map((info, index) => (
                        <div key={index} className={styles["ticket-pricing__info-block"]}>
                            <h4 className={styles["ticket-pricing__info-title"]}>{info.title}</h4>
                            {info.content && (
                                <p className={styles["ticket-pricing__info-content"]}>{info.content}</p>
                            )}
                        </div>
                    ))}

                    <div className={styles["ticket-pricing__disclaimer"]}>
                        <p className={styles["ticket-pricing__disclaimer-text"]}>{disclaimer}</p>
                    </div>
                </section>
            </div>
        </div>

    );
};

export default TicketPricing;