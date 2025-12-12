import React, { useState } from 'react';
import styles from "./Header.module.scss";
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // Hàm build className cho NavLink
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive
            ? `${styles["ncc-header__nav-link"]} ${styles["ncc-header__nav-link--active"]}`
            : styles["ncc-header__nav-link"];

    return (
        <header className={styles["ncc-header"]}>
            <div className={styles["ncc-header__container"]}>

                {/* Left Section */}
                <div className={styles["ncc-header__left"]}>

                    {/* Logo */}
                    <div className={styles["ncc-header__logo"]}>
                        <img
                            src="https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765328855/image_fvmspc.svg"
                            alt="NCC Logo"
                            className={styles["ncc-header__logo-img"]}
                        />

                        <div className={styles["ncc-header__logo-text"]}>
                            <div className={styles["ncc-header__logo-title"]}>
                                TRUNG TÂM CHIẾU PHIM QUỐC GIA
                            </div>
                            <div className={styles["ncc-header__logo-subtitle"]}>
                                National Cinema Center
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className={styles["ncc-header__nav"]}>
                        <NavLink to="/" className={navLinkClass}>Trang chủ</NavLink>
                        <NavLink to="/calendar" className={navLinkClass}>Lịch chiếu</NavLink>
                        <NavLink to="/newpage" className={navLinkClass}>Tin tức</NavLink>
                        <NavLink to="/promotion" className={navLinkClass}>Khuyến mãi</NavLink>
                        <NavLink to="/pricing" className={navLinkClass}>Giá vé</NavLink>
                        <NavLink to="/festival" className={navLinkClass}>Liên hoan phim</NavLink>
                    </nav>

                </div>

                {/* Desktop Auth Buttons */}
                <div className={styles["ncc-header__auth"]}>
                    <button className={`${styles["ncc-header__btn"]} ${styles["ncc-header__btn--login"]}`}>
                        Đăng ký
                    </button>
                    <button className={`${styles["ncc-header__btn"]} ${styles["ncc-header__btn--signup"]}`}>
                        Đăng nhập
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button className={styles["ncc-header__menu-btn"]} onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className={styles["ncc-header__mobile-menu"]}>
                    <nav className={styles["ncc-header__mobile-nav"]}>
                        <NavLink to="/" className={navLinkClass}>Trang chủ</NavLink>
                        <NavLink to="/calendar" className={navLinkClass}>Lịch chiếu</NavLink>
                        <NavLink to="/newpage" className={navLinkClass}>Tin tức</NavLink>
                        <NavLink to="/promotion" className={navLinkClass}>Khuyến mãi</NavLink>
                        <NavLink to="/pricing" className={navLinkClass}>Giá vé</NavLink>
                        <NavLink to="/festival" className={navLinkClass}>Liên hoan phim</NavLink>
                    </nav>

                    <div className={styles["ncc-header__mobile-auth"]}>
                        <button className={`${styles["ncc-header__btn"]} ${styles["ncc-header__btn--login"]}`}>
                            Đăng ký
                        </button>
                        <button className={`${styles["ncc-header__btn"]} ${styles["ncc-header__btn--signup"]}`}>
                            Đăng nhập
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
