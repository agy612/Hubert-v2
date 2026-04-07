import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/ceo/dashboard" replace />} />
          <Route path="ceo/dashboard" element={<Dashboard />} />
          <Route
            path="ceo/revenue"
            element={
              <div className="text-center py-20 text-gray-500">매출 분석 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/patients"
            element={
              <div className="text-center py-20 text-gray-500">환자 분석 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/injections"
            element={
              <div className="text-center py-20 text-gray-500">주석 분석 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/staff"
            element={
              <div className="text-center py-20 text-gray-500">직원 분석 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/report"
            element={
              <div className="text-center py-20 text-gray-500">경영 리포트 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/notifications"
            element={
              <div className="text-center py-20 text-gray-500">알림 설정 페이지 (준비중)</div>
            }
          />
          <Route
            path="ceo/goals"
            element={
              <div className="text-center py-20 text-gray-500">목표 관리 페이지 (준비중)</div>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
