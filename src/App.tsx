import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { Activity } from './pages/Activity';
import { DriverAssigned } from './pages/DriverAssigned';
import { Home } from './pages/Home';
import { LocationSelection } from './pages/LocationSelection';
import { NoDrivers } from './pages/NoDrivers';
import { Offers } from './pages/Offers';
import { Profile } from './pages/Profile';
import { SearchingDriver } from './pages/SearchingDriver';
import { VehicleSelection } from './pages/VehicleSelection';

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/locations" element={<LocationSelection />} />
          <Route path="/vehicles" element={<VehicleSelection />} />
          <Route path="/searching" element={<SearchingDriver />} />
          <Route path="/driver-assigned" element={<DriverAssigned />} />
          <Route path="/no-drivers" element={<NoDrivers />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}
