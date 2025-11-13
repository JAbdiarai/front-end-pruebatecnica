import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import api from '../utils/api'

const transactionSchema = yup.object({
  reference: yup.string().required('La referencia es requerida'),
  amount: yup
    .number()
    .typeError('El monto debe ser un número')
    .positive('El monto debe ser positivo')
    .required('El monto es requerido'),
  currency: yup
    .string()
    .oneOf(['USD', 'EUR', 'GBP', 'MXN'], 'Moneda no válida')
    .required('La moneda es requerida'),
})

type TransactionFormData = yup.InferType<typeof transactionSchema>

interface CreateTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function CreateTransactionModal({ isOpen, onClose, onSuccess }: CreateTransactionModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TransactionFormData>({
    resolver: yupResolver(transactionSchema),
  })

  const onSubmit = async (data: TransactionFormData) => {
    try {
      await api.post('/transactions', data)
      reset()
      onSuccess()
      onClose()
    } catch (error: any) {
      console.error('Error al crear transacción:', error)
      alert(error?.response?.data?.error ?? 'Error al crear la transacción')
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-100">Nueva Transacción</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="reference" className="block text-sm font-medium text-gray-200 mb-1">
              Referencia
            </label>
            <input
              id="reference"
              type="text"
              {...register('reference')}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="REF-001"
            />
            {errors.reference && (
              <p className="mt-1 text-sm text-red-400">{errors.reference.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-200 mb-1">
              Monto
            </label>
            <input
              id="amount"
              type="number"
              step="0.01"
              {...register('amount')}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="100.00"
            />
            {errors.amount && (
              <p className="mt-1 text-sm text-red-400">{errors.amount.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="currency" className="block text-sm font-medium text-gray-200 mb-1">
              Moneda
            </label>
            <select
              id="currency"
              {...register('currency')}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Seleccionar moneda</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="MXN">MXN</option>
            </select>
            {errors.currency && (
              <p className="mt-1 text-sm text-red-400">{errors.currency.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Creando...' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
