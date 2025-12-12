import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/swiper-bundle.css";

type Movie = {
  id: number;
  title: string;
  rating: number;
  genre?: string;
  poster: string;
};

const baseMovies: Movie[] = [
  {
    id: 1,
    title: "CƯỜI XUYÊN BIÊN GIỚI",
    rating: 9.0,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765361311/cuoixuyenbiengioi_eed8av.png",
  },
  {
    id: 2,
    title: "ĐÔI BẠN HỌC YÊU",
    rating: 8.8,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765361311/doibanhocyeu_iwl4oy.png",
  },
  {
    id: 3,
    title: "HỌC VIỆN ANH HÙNG",
    rating: 8.3,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765361311/hocvienanhhung_szm2qq.png",
  },
  {
    id: 4,
    title: "MẬT MÃ QUỶ ĐỎ",
    rating: 8.7,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765361312/matmaquydo_id5d7k.png",
  },
  {
    id: 5,
    title: "BÍ ẨN CHIẾC TÀU MA",
    rating: 8.5,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379063/Bianchiectauma_bnac7l.png",
  },
  {
    id: 6,
    title: "TIẾNG GỌI CỦA OAN HỒN",
    rating: 8.4,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379052/Tienggoicuaoanhon_lxkkjy.png",
  },
  {
    id: 7,
    title: "VÙNG ĐẤT BỊ NGUYỀN RỦA",
    rating: 9.0,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379055/Vungdatbinguyenrua_r9wuce.png",
  },
  {
    id: 8,
    title: "ĐỪNG BUÔNG TAY",
    rating: 8.8,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379055/Dungbuongtay_n7v1jo.png",
  },
  {
    id: 9,
    title: "VÂY HÃM ĐÀI BẮC",
    rating: 8.3,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379054/Vayhamtaidaibac_qkweku.png",
  },
  {
    id: 10,
    title: "VENOM: THE LAST DANCE - T13",
    rating: 8.7,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379054/venom_w6buyi.png",
  },
  {
    id: 11,
    title: "CÔ DÂU HÀO MÔN - T18",
    rating: 8.5,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379053/Codauhaomon_kiopen.png",
  },
  {
    id: 12,
    title: "THẦN DƯỢC - T18",
    rating: 8.4,
    poster:
      "https://res.cloudinary.com/diprwc5iy/image/upload/v1765379052/Thanduoc_dltmvt.png",
  },
];

const nowPlaying = baseMovies.map((m, i) => ({
  ...m,
  id: i + 10,
}));

const comingSoon = baseMovies.map((m, i) => ({
  ...m,
  id: 500 + i,
}));

const promos = [
  {
    id: 1,
    title: "Đồng giá 25K trước 12h",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Combo bắp nước siêu hời",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop",
  },
];

const events = [
  {
    id: 1,
    title: "Suất chiếu sớm cuối tuần",
    image:
      "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Q&A cùng đạo diễn",
    image:
      "https://images.unsplash.com/photo-1505685296765-3a2736de412f?w=800&h=600&fit=crop",
  },
];

const topHot = baseMovies.slice(0, 3).map((m, i) => ({
  ...m,
  id: 300 + i,
}));

// ----------------------------------------------------
// HERO
// ----------------------------------------------------

const Hero: React.FC = () => {
  return (
    <section className="pt-20">
      <div className="relative mx-4 lg:mx-8 rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
        <div className="relative h-[260px] md:h-[340px] lg:h-[460px]">
          <img
            src="https://res.cloudinary.com/diprwc5iy/image/upload/v1765361311/banner_ebzzbo.jpg"
            alt="Movie banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
      </div>
    </section>
  );
};

// ----------------------------------------------------
// SECTION TITLE
// ----------------------------------------------------

const SectionHeading: React.FC<{ title: string; color?: string }> = ({
  title,
  color = "#e5e5e5",
}) => (
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-xl md:text-2xl font-bold" style={{ color }}>
      {title}
    </h2>
  </div>
);

// ----------------------------------------------------
// MOVIE CARD (with overlay button)
// ----------------------------------------------------

const MovieCard: React.FC<{
  movie: Movie;
  size?: "lg" | "md" | "sm";
  showGenreBadge?: boolean;
}> = ({ movie, size = "md", showGenreBadge }) => {
  const sizeClass =
    size === "lg"
      ? "w-full h-[300px]"
      : size === "sm"
      ? "w-full h-[225px]"
      : "w-full h-[280px]";

  return (
    <div className="group relative overflow-hidden rounded-xl bg-[#1a1a1a] border border-white/5 shadow-lg shadow-black/40 transition hover:-translate-y-1 hover:shadow-[#dc2626]/20">
      <div className={`relative ${sizeClass}`}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transform transition duration-500 group-hover:scale-105"
        />

        {/* OVERLAY + BUTTON */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-black/60 flex items-center justify-center">
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg shadow-lg transition">
            Đặt vé
          </button>
        </div>

        {/* Rating + title */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/60 to-transparent">
          <div className="flex items-center gap-2 text-yellow-400 text-sm font-semibold">
            <Star className="w-4 h-4 fill-yellow-400" />
            {movie.rating.toFixed(1)}
            {showGenreBadge && movie.genre && (
              <span className="ml-auto px-2 py-0.5 text-xs rounded-full bg-white/10 text-white">
                {movie.genre}
              </span>
            )}
          </div>
          <p className="mt-1 font-semibold text-white line-clamp-1">
            {movie.title}
          </p>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------
// SIDEBAR DESKTOP (giữ nguyên như cũ)
// ----------------------------------------------------

const Sidebar: React.FC = () => {
  return (
    <aside className="w-[300px] shrink-0 sticky top-24 space-y-6">
      {/* PROMOS */}
      <div className="bg-[#1a1a1a] rounded-xl border border-white/5 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Khuyến mãi</h3>
          <a className="text-xs text-gray-300 hover:text-white" href="#">
            Xem tất cả →
          </a>
        </div>

        <div className="space-y-3">
          {promos.map((promo) => (
            <div
              key={promo.id}
              className="rounded-lg overflow-hidden border border-white/5 shadow-lg shadow-black/30"
            >
              <div className="relative h-[140px]">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-sm font-semibold text-white leading-tight">
                    {promo.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EVENTS */}
      <div className="bg-[#1a1a1a] rounded-xl border border-white/5 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Sự kiện</h3>
          <a className="text-xs text-gray-300 hover:text-white" href="#">
            Xem tất cả →
          </a>
        </div>

        <div className="space-y-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-lg overflow-hidden border border-white/5 shadow-lg shadow-black/30"
            >
              <div className="relative h-[140px]">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="absolute bottom-2 left-3 right-3">
                  <p className="text-sm font-semibold text-white leading-tight">
                    {ev.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* TOP HOT */}
      <div className="bg-[#1a1a1a] rounded-xl border border-white/5 p-4">
        <h3 className="text-lg font-semibold mb-3 text-white">Top phim hot</h3>
        <div className="space-y-3">
          {topHot.map((movie) => (
            <div key={movie.id} className="flex items-center gap-3">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-14 h-14 rounded-md object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-white line-clamp-1">
                  {movie.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-yellow-400">
                  <Star className="w-3 h-3 fill-yellow-400" />
                  {movie.rating.toFixed(1)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

// ----------------------------------------------------
// SIDEBAR MOBILE/TABLET (Swiper ngang)
// ----------------------------------------------------

const SidebarMobile: React.FC = () => {
  return (
    <div className="space-y-10">

      {/* PROMOS */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-white">Khuyến mãi</h3>

        <Swiper slidesPerView={1.2} spaceBetween={12}>
          {promos.map((p) => (
            <SwiperSlide key={p.id}>
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#1a1a1a]">
                <img src={p.image} className="h-40 w-full object-cover" />
                <p className="p-3 text-sm text-white font-medium">{p.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* EVENTS */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-white">Sự kiện</h3>

        <Swiper slidesPerView={1.2} spaceBetween={12}>
          {events.map((ev) => (
            <SwiperSlide key={ev.id}>
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#1a1a1a]">
                <img src={ev.image} className="h-40 w-full object-cover" />
                <p className="p-3 text-sm text-white font-medium">{ev.title}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* TOP HOT */}
      <div>
        <h3 className="text-lg font-semibold mb-3 text-white">Top phim hot</h3>

        <Swiper slidesPerView={1.4} spaceBetween={12}>
          {topHot.map((movie) => (
            <SwiperSlide key={movie.id}>
              <div className="flex items-center gap-3 bg-[#1a1a1a] p-3 rounded-xl border border-white/10">
                <img
                  src={movie.poster}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-white font-semibold">
                    {movie.title}
                  </p>
                  <div className="flex items-center gap-1 text-yellow-400 text-xs">
                    <Star className="w-3 h-3 fill-yellow-400" />
                    {movie.rating}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

    </div>
  );
};

// ----------------------------------------------------
// MOVIE GRID (coverflow cho mobile/tablet)
// ----------------------------------------------------

const MovieGrid: React.FC<{
  movies: Movie[];
  size?: "lg" | "md" | "sm";
  colorTitle?: string;
  title: string;
  slidesDesktop?: number;
  slidesTablet?: number;
  slidesMobile?: number;
  enableCoverflow?: boolean;
}> = ({
  movies,
  size,
  title,
  colorTitle,
  slidesDesktop = 6,
  slidesTablet = 3,
  slidesMobile = 2,
  enableCoverflow = true,
}) => {
  const [viewport, setViewport] = useState<"mobile" | "tablet" | "desktop">(
    () => {
      if (typeof window === "undefined") return "desktop";
      if (window.innerWidth < 768) return "mobile";
      if (window.innerWidth < 1280) return "tablet";
      return "desktop";
    }
  );

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth < 768) setViewport("mobile");
      else if (window.innerWidth < 1280) setViewport("tablet");
      else setViewport("desktop");
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const useCoverflow = enableCoverflow && viewport !== "desktop";
  const modules = useCoverflow ? [Navigation, EffectCoverflow] : [Navigation];
  const effectProp = useCoverflow ? "coverflow" : undefined;
  const coverflowStretch = viewport === "mobile" ? -120 : -100;
  const coverflowDepth = 220;
  const coverflowSpace = useCoverflow ? -40 : 16;

  const desktopItems = movies.slice(0, 16);

  if (viewport === "desktop") {
    return (
      <section className="space-y-4">
        <SectionHeading title={title} color={colorTitle} />
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {desktopItems.map((movie) => (
            <MovieCard key={movie.id} movie={movie} size={size} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <SectionHeading title={title} color={colorTitle} />

      <Swiper
        modules={modules}
        navigation
        loop
        effect={effectProp as any}
        centeredSlides={useCoverflow}
        slidesPerView={viewport === "tablet" ? slidesTablet : slidesMobile}
        spaceBetween={coverflowSpace}
        coverflowEffect={
          useCoverflow
            ? {
                rotate: 0,
                stretch: coverflowStretch,
                depth: coverflowDepth,
                modifier: 0.9,
                slideShadows: false,
              }
            : undefined
        }
        breakpoints={{
          0: {
            slidesPerView: slidesMobile,
            centeredSlides: useCoverflow,
            spaceBetween: coverflowSpace,
          },
          768: {
            slidesPerView: slidesTablet,
            centeredSlides: useCoverflow,
            spaceBetween: useCoverflow ? -20 : 16,
          },
          1280: {
            slidesPerView: slidesDesktop,
            centeredSlides: false,
            spaceBetween: 16,
          },
        }}
        className={useCoverflow ? "movie-swiper-coverflow pb-4" : "pb-4"}
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id} className="pb-6">
            <div className="coverflow-card">
              <MovieCard movie={movie} size={size} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

// ----------------------------------------------------
// HOMEPAGE
// ----------------------------------------------------

export default function HomePage() {
  return (
    <div className="bg-[#0a0a0a] text-[#e5e5e5] min-h-screen">
      <Hero />

      <div className="container mx-auto px-4 lg:px-6 xl:px-8 mt-12 flex flex-col xl:flex-row gap-8">

        {/* MAIN CONTENT */}
        <div className="flex-1 min-w-0 space-y-12">

          <MovieGrid
            title="🔴 PHIM ĐANG CHIẾU"
            movies={nowPlaying}
            size="md"
            colorTitle="#f97316"
            slidesMobile={1.5}
            slidesTablet={3}
            slidesDesktop={6}
          />

          {/* SIDEBAR MOBILE/TABLET */}
          <div className="xl:hidden">
            <SidebarMobile />
          </div>

          <MovieGrid
            title="⏳ PHIM SẮP CHIẾU"
            movies={comingSoon}
            size="md"
            colorTitle="#60a5fa"
            slidesMobile={1.5}
            slidesTablet={3}
            slidesDesktop={6}
          />

        </div>

        {/* SIDEBAR DESKTOP */}
        <div className="hidden xl:block h-fit">
          <Sidebar />
        </div>
      </div>

      {/* Custom Swiper Styles */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .movie-swiper-coverflow .swiper-slide .coverflow-card {
          transition: transform 0.35s ease, opacity 0.35s ease, filter 0.35s ease;
          transform-origin: center center;
          opacity: 0.35;
          transform: scale(0.88);
          filter: brightness(0.6) blur(2px);
        }
        .movie-swiper-coverflow .swiper-slide-active .coverflow-card {
          opacity: 1;
          transform: scale(1.06);
          filter: brightness(1);
        }
        .movie-swiper-coverflow .swiper-slide-next .coverflow-card,
        .movie-swiper-coverflow .swiper-slide-prev .coverflow-card {
          opacity: 0.55;
          transform: scale(0.93);
          filter: brightness(0.8) blur(1px);
        }
      `,
        }}
      />
    </div>
  );
}
