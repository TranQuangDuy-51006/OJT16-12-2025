import { createBrowserRouter } from "react-router-dom";
import Calendar from "../pages/Calendar/Calendar";
import Festival from "../pages/Festival/Festival";
import FestivalDetails from "../pages/Festival/FestivalDetails/FestivalDetails";
import HomePage from "../pages/Home/HomePage";
import HomeScreent from "../pages/HomeScreent/HomeScreent";
import InforPage from "../pages/NewsPage/InforPage/InforPage";
import NewsPage from "../pages/NewsPage/NewsPage";
import PromotionsPage from "../pages/Promotions/PromotionsPage";
import TicketPricing from "../pages/TicketPrice/TicketPricing";
import AdminLayout from "../pages/Admin/AdminLayout";
import BookingManager from "../pages/Admin/BookingManager";
import Dashboard from "../pages/Admin/Dashboard";
import FestivalManager from "../pages/Admin/FestivalManager";
import MovieManager from "../pages/Admin/MovieManager";
import NewsManager from "../pages/Admin/NewsManager";
import ShowtimeManager from "../pages/Admin/ShowtimeManager";
import TicketPriceManager from "../pages/Admin/TicketPriceManager";
import UserManager from "../pages/Admin/UserManager";
import MovieDetail from "../pages/MovieDetail/MovieDetail";
import Payment from "../pages/MovieDetail/Payment/Payment";
import PaymentSuccess from "../pages/MovieDetail/Payment/PaymentSuccess/PaymentSuccess";
// import HomePage from "../pages/Home/HomePage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomeScreent></HomeScreent>,
        children: [
            {
                index: true,
                // element: <HomePage></HomePage>,
                // element: <Payment/>
                // element: <PaymentSuccess/>
                element: <MovieDetail/>
            },
            {   
                path: "payment",
                element: <Payment/>
            },
            {
                path: "pricing",     
                element: <TicketPricing />
            },
            {
                path: "promotion",
                element: <PromotionsPage/>
            },
            {
                path: "festival",
                element: <Festival/>
            },
            {
                path: "festivalDetail/:id",
                element: <FestivalDetails/>
            },
            {
                path: "newpage",
                element: <NewsPage/>
            },
            
            {
                path: "news/:id",   
                element: <InforPage />
            },
            {
                path: "calendar",
                element: <Calendar/>
            },
            
        ]

    },
    
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            { index: true, element: <Dashboard /> },
            { path: "dashboard", element: <Dashboard /> },
            { path: "movies", element: <MovieManager /> },
            { path: "users", element: <UserManager /> },
            { path: "showtimes", element: <ShowtimeManager /> },
            { path: "bookings", element: <BookingManager /> },
            { path: "prices", element: <TicketPriceManager /> },
            { path: "news", element: <NewsManager /> },
            { path: "festival", element: <FestivalManager /> }
        ]
    }


])