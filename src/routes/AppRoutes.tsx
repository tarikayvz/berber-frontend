import { NotificationsPage } from '../pages/NotificationsPage'
import { EmployeePage, EmployeePasswordPage } from "../pages/EmployeePage"
import { OwnerPage } from "../pages/OwnerPage"
import { BookingPage } from '../pages/BookingPage'
import { AppointmentsPage } from '../pages/AppointmentsPage'
import { CustomerPage } from '../pages/CustomerPage'
import { DiscoverPage } from '../pages/DiscoverPage'
import { RequireRole } from './RequireRole'
import { AdminPage, ApplicationPage } from "../pages/AdminPage"
import { Route, Routes } from 'react-router-dom'
import { PublicLayout } from '../layouts/PublicLayout'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { AuthPreviewPage } from '../pages/AuthPreviewPage'
export function AppRoutes(){return <Routes><Route element={<PublicLayout/>}><Route index element={<HomePage/>}/><Route path="kesfet" element={<DiscoverPage/>}/><Route path="giris" element={<AuthPreviewPage/>}/><Route path="kayit" element={<AuthPreviewPage register/>}/><Route element={<RequireRole role="CUSTOMER"/>}><Route path="musteri/basvurular" element={<ApplicationPage/>}/><Route path="musteri" element={<CustomerPage/>}/><Route path="musteri/randevular" element={<AppointmentsPage/>}/><Route path="musteri/randevu/:shopId" element={<BookingPage/>}/></Route><Route element={<RequireRole role="BARBER_OWNER"/>}><Route path="isletme" element={<OwnerPage/>}/></Route><Route element={<RequireRole role="EMPLOYEE"/>}><Route path="calisan" element={<EmployeePage/>}/></Route><Route element={<RequireRole role="ADMIN"/>}><Route path="admin" element={<AdminPage/>}/></Route><Route element={<RequireRole role="EMPLOYEE" passwordPage/>}><Route path="sifre-degistir" element={<EmployeePasswordPage/>}/></Route><Route path="bildirimler" element={<NotificationsPage/>}/><Route path="yetkisiz" element={<section className="p-10">Bu sayfaya erişim yetkiniz yok.</section>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes>}
