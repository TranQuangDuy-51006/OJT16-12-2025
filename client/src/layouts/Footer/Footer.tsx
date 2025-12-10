import React from 'react';
import './Footer.scss';

const Footer: React.FC = () => {
    const navLinks = [
        { label: 'Chính sách', href: '#' },
        { label: 'Lịch chiếu', href: '#' },
        { label: 'Tin tức', href: '#' },
        { label: 'Giá vé', href: '#' },
        { label: 'Hỏi đáp', href: '#' },
        { label: 'Liên hệ', href: '#' },
    ];

    const socialLinks = [
        { 
            icon: 'https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333887/Facebook_elng4a.svg', 
            alt: 'Facebook', 
            href: '#' 
        },
        { 
            icon: 'https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333952/Zalo_awohak.svg', 
            alt: 'Zalo', 
            href: '#' 
        },
        { 
            icon: 'https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333958/Youtube_fepqf5.svg', 
            alt: 'YouTube', 
            href: '#' 
        },
    ];

    const appLinks = [
        {
            image: 'https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333965/GG_Play_sc6acs.svg',
            alt: 'Google Play',
            href: '#'
        },
        {
            image: 'https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333971/App_store_lupsr3.svg',
            alt: 'App Store',
            href: '#'
        }
    ];

    return (
        <footer className="footer">
            {/* Desktop Layout */}
            <div className="footer__desktop">
                <div className="footer__container">
                    {/* Navigation Links */}
                    <nav className="footer__nav">
                        {navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                className="footer__nav-link"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Social & App Links */}
                    <div className="footer__links">
                        {/* Social Icons */}
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                className="footer__social-link"
                                aria-label={social.alt}
                            >
                                <img src={social.icon} alt={social.alt} className="footer__social-icon" />
                            </a>
                        ))}

                        {/* App Store Buttons */}
                        {appLinks.map((app, index) => (
                            <a
                                key={index}
                                href={app.href}
                                className="footer__app-link"
                                aria-label={app.alt}
                            >
                                <img src={app.image} alt={app.alt} className="footer__app-image" />
                            </a>
                        ))}

                        {/* Certificate Badge */}
                        <a
                            href="#"
                            className="footer__certificate-link"
                            aria-label="Đã thông báo Bộ Công Thương"
                        >
                            <img
                                src="https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333976/Copyright_uev3pc.svg"
                                alt="Bộ Công Thương"
                                className="footer__certificate-image"
                            />
                        </a>
                    </div>

                    {/* Footer Info */}
                    <div className="footer__info">
                        <p className="footer__text">
                            Cơ quan chủ quản: BỘ VĂN HÓA, THỂ THAO VÀ DU LỊCH
                        </p>
                        <p className="footer__text">
                            Bản quyền thuộc Trung tâm Chiếu phim Quốc gia.
                        </p>
                        <p className="footer__text">
                            Giấy phép số 224/GP- TTĐT ngày 31/8/2010 - Chịu trách nhiệm: Vũ Đức Tùng - Giám đốc.
                        </p>
                        <p className="footer__text">
                            Địa chỉ: 87 Láng Hạ, Quận Ba Đình, Tp. Hà Nội - Điện thoại: 024.35141791
                        </p>
                        <p className="footer__copyright">
                            © 2023 By NCC - All rights reserved.
                        </p>
                    </div>
                </div>
            </div>

            {/* Mobile Layout */}
            <div className="footer__mobile">
                <div className="footer__mobile-container">
                    {/* Navigation Grid */}
                    <nav className="footer__mobile-nav">
                        {navLinks.map((link, index) => (
                            <a
                                key={index}
                                href={link.href}
                                className="footer__mobile-nav-link"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Social Icons */}
                    <div className="footer__mobile-social">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                className="footer__mobile-social-link"
                                aria-label={social.alt}
                            >
                                <img src={social.icon} alt={social.alt} className="footer__mobile-social-icon" />
                            </a>
                        ))}
                    </div>

                    {/* App Links */}
                    <div className="footer__mobile-apps">
                        {appLinks.map((app, index) => (
                            <a
                                key={index}
                                href={app.href}
                                className="footer__mobile-app-link"
                                aria-label={app.alt}
                            >
                                <img src={app.image} alt={app.alt} className="footer__mobile-app-image" />
                            </a>
                        ))}
                    </div>

                    {/* Certificate Badge */}
                    <div className="footer__mobile-certificate">
                        <a
                            href="#"
                            className="footer__mobile-certificate-link"
                            aria-label="Đã thông báo Bộ Công Thương"
                        >
                            <img
                                src="https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765333976/Copyright_uev3pc.svg"
                                alt="Bộ Công Thương"
                                className="footer__mobile-certificate-image"
                            />
                        </a>
                    </div>

                    {/* Footer Info */}
                    <div className="footer__mobile-info">
                        <p className="footer__mobile-text">
                            Cơ quan chủ quản: BỘ VĂN HÓA, THỂ THAO<br />
                            VÀ DU LỊCH
                        </p>
                        <p className="footer__mobile-text">
                            Bản quyền thuộc Trung tâm Chiếu phim<br />
                            Quốc gia.
                        </p>
                        <p className="footer__mobile-text">
                            Giấy phép số: 224/GP- TTĐT ngày 31/8/2010 -<br />
                            Chịu trách nhiệm: Vũ Đức Tùng - Giám đốc.
                        </p>
                        <p className="footer__mobile-text">
                            Địa chỉ: 87 Láng Hạ, Quận Ba Đình, Tp. Hà<br />
                            Nội - Điện thoại: 024.35141791
                        </p>
                        <p className="footer__mobile-copyright">
                            © 2023 By NCC - All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;