
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import './App.css';
import HomePage from './HomePage';
import DetailPage from './DetailPage';
import IssuesList from './IssuesList';
import MedicineList from './MedicineList';
import CartPage from './CartPage';
import Notifications from './components/Notifications';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/detailspage/:issueid" element={<DetailPage />} />
        <Route path="/issueslist" element={<IssuesList />} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/medicineslist" element={<MedicineList />} />
        <Route path="/notifications" element={<Notifications/> } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
