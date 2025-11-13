import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/login/Login'
import Transactions from './transactions/Transactions'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/transactions" replace />} />
      <Route path="/login" element={<Login />} />
        <Route path="/transactions" element={<Transactions />} />
      <Route path="*" element={<Navigate to="/transactions" replace />} />
    </Routes>
  )
}
