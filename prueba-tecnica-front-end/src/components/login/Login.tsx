import { useForm, FormProvider,  } from 'react-hook-form'
import { useState } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/api'
import { auth } from '../../store/auth'

// Schema de validación con Yup
const loginSchema = yup.object({
    email: yup
        .string()
        .email('El email debe ser válido')
        .required('El email es requerido'),
    password: yup
        .string()
        .min(6, 'La contraseña debe tener al menos 6 caracteres')
        .required('La contraseña es requerida'),
})

type LoginFormData = yup.InferType<typeof loginSchema>

export default function Login() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    // Configurar React Hook Form con Yup resolver
    const methods = useForm<LoginFormData>({
        resolver: yupResolver(loginSchema),
        mode: 'onChange',
    })

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = methods

    const onSubmit = async (payload: LoginFormData) => {
        try {
            const { data } = await api.post('/auth/login', { email: payload.email, password: payload.password })
            auth.login(data.accessToken)
            auth.setUser({ email: payload.email })
            navigate('/transactions', { replace: true })
        } catch (err: any) {
            setError(err?.response?.data?.error ?? 'Error al iniciar sesión')
        } finally {
            setLoading(false)
        }
    }

    return (
        <FormProvider {...methods}>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img
                        alt="Your Company"
                        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                        className="mx-auto h-10 w-auto"
                    />
                    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-100">
                        Sign in to your account
                    </h2>
                </div>

                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    {error && <div style={{ background:'#7f1d1d', color:'#fecaca', padding:10, borderRadius:8, marginBottom:12 }}>{error}</div>}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                                Email address
                            </label>
                            <div className="mt-2">
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    {...register('email')}
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                                    Password
                                </label>
                            </div>
                            <div className="mt-2">
                                <input
                                    id="password"
                                    type="password"
                                    autoComplete="current-password"
                                    {...register('password')}
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                                {errors.password && (
                                    <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
                                )}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Signing in...' : 'Sign in'}
                            </button>
                        </div>
                    </form>
                </div>
                <p className="mt-10 text-center text-sm/6 text-gray-400">
                    <a className="font-semibold text-indigo-400 hover:text-indigo-300" onClick={(e) => {
                        e.preventDefault()
                        navigate('/register')
                    }}>
                        Registrate
                    </a>
                </p>

            </div>
        </FormProvider>
    )
}
