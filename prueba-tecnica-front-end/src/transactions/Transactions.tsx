import { useEffect, useState } from 'react'
import api from '../utils/api'
import type { Transaction } from '../types/types'
import { auth } from '../store/auth'
import { useNavigate } from 'react-router-dom'
import CreateTransactionModal from '../components/CreateTransactionModal'

export default function Transactions() {
  const [rows, setRows] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const nav = useNavigate()

  const loadTransactions = async () => {
    try {
      setLoading(true)
      const { data } = await api.get<Transaction[]>('/transactions')
      setRows(data)
      setError(null)
    } catch (err: any) {
      setError(err?.response?.data?.error ?? 'Error al cargar transacciones')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTransactions()
  }, [])

  const onLogout = () => {
    auth.logout()
    auth.setUser(null)
    nav('/login', { replace: true })
  }

  const handleModalSuccess = () => {
    loadTransactions()
  }

  return (
    <div style={{ minHeight:'100vh', background:'#0b1220', color:'#e2e8f0' }}>
      <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 24px', borderBottom:'1px solid #1f2a44' }}>
        <h2 style={{ margin:0 }}>Transacciones</h2>
        <div style={{ display:'flex', gap:'12px' }}>
          <button
            onClick={() => setIsModalOpen(true)}
            style={{ background:'#4f46e5', color:'#fff', border:0, borderRadius:8, padding:'8px 16px', cursor:'pointer' }}
          >
            + Nueva Transacción
          </button>
          <button onClick={onLogout} style={{ background:'#ef4444', color:'#fff', border:0, borderRadius:8, padding:'8px 12px' }}>Cerrar sesión</button>
        </div>
      </header>

      <main style={{ padding:24 }}>
        {loading && <p>Cargando…</p>}
        {error && <p style={{ color:'#fecaca' }}>{error}</p>}
        {!loading && !error && (
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ background:'#0f172a' }}>
                  <th style={th}>Fecha</th>
                  <th style={th}>Referencia</th>
                  <th style={th}>Monto</th>
                  <th style={th}>Moneda</th>
                  <th style={th}>Estatus</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.id} style={{ borderBottom:'1px solid #1f2a44' }}>
                    <td style={td}>{new Date(t.created_at).toLocaleString()}</td>
                    <td style={td}>{t.reference}</td>
                    <td style={td}>{Number(t.amount).toFixed(2)}</td>
                    <td style={td}>{t.currency}</td>
                    <td style={td}>
                      <span style={{ padding:'4px 8px', borderRadius:999, background: badgeBg(t.status), color:'#0b1220', fontWeight:600 }}>
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td style={td} colSpan={5}>Sin transacciones.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <CreateTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleModalSuccess}
      />
    </div>
  )
}

const th: React.CSSProperties = { textAlign:'left', padding:'10px 12px', fontWeight:600, fontSize:14, borderBottom:'1px solid #1f2a44' }
const td: React.CSSProperties = { padding:'10px 12px', fontSize:14 }

function badgeBg(status: Transaction['status']) {
  switch (status) {
    case 'SETTLED': return '#22c55e'
    case 'AUTHORIZED': return '#fde047'
    case 'REFUNDED': return '#a78bfa'
    case 'FAILED': return '#f87171'
    default: return '#60a5fa'
  }
}
