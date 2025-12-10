import React, { useState } from 'react';

import "./Header.scss"
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="ncc-header">
            <div className="ncc-header__container">
                {/* Logo */}
                <div className='ncc-header__left'> 
                    <div className="ncc-header__logo">
                        <img
                            src="https://res.cloudinary.com/dgdtw2vlj/image/upload/v1765328855/image_fvmspc.svg"   // đổi thành ảnh bạn muốn
                            alt="NCC Logo"
                            className="ncc-header__logo-img"
                        />

                        <div className="ncc-header__logo-text">
                            <div className="ncc-header__logo-title">TRUNG TÂM CHIẾU PHIM QUỐC GIA</div>
                            <div className="ncc-header__logo-subtitle">National Cinema Center</div>
                        </div>
                    </div>


                    {/* Desktop Navigation */}
                    <nav className="ncc-header__nav">
                        <a href="#" className="ncc-header__nav-link ncc-header__nav-link--active">Trang chủ</a>
                        <a href="#" className="ncc-header__nav-link">Lịch chiếu</a>
                        <a href="#" className="ncc-header__nav-link">Tin tức</a>
                        <a href="#" className="ncc-header__nav-link">Khuyến mãi</a>
                        <a href="#" className="ncc-header__nav-link">Giá vé</a>
                        <a href="#" className="ncc-header__nav-link">Liên hoan phim</a>
                    </nav>
                </div>

                {/* Desktop Auth Buttons */}
                <div className="ncc-header__auth">
                    <button className="ncc-header__btn ncc-header__btn--login">Đăng ký</button>
                    <button className="ncc-header__btn ncc-header__btn--signup">Đăng nhập</button>
                </div>

                {/* Mobile Menu Button */}
                <button className="ncc-header__menu-btn" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="ncc-header__mobile-menu">
                    <nav className="ncc-header__mobile-nav">
                        <a href="#" className="ncc-header__mobile-link ncc-header__mobile-link--active">Trang chủ</a>
                        <a href="#" className="ncc-header__mobile-link">Lịch chiếu</a>
                        <a href="#" className="ncc-header__mobile-link">Tin tức</a>
                        <a href="#" className="ncc-header__mobile-link">Khuyến mãi</a>
                        <a href="#" className="ncc-header__mobile-link">Giá vé</a>
                        <a href="#" className="ncc-header__mobile-link">Liên hoan phim</a>
                    </nav>
                    <div className="ncc-header__mobile-auth">
                        <button className="ncc-header__btn ncc-header__btn--login">Đăng ký</button>
                        <button className="ncc-header__btn ncc-header__btn--signup">Đăng nhập</button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;