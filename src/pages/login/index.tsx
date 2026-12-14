import React, { useState } from 'react'
import { Eye, EyeOff, Sprout } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { login as loginService } from '@/services/authService'
import { login as loginAction } from '@/store/slices/authSlice'
import { useAppDispatch } from '@/store/hooks'
import { toast } from 'react-toastify'
import axios from 'axios'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)


  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const response = await loginService({
        email,
        password
      })

      dispatch(
        loginAction(response.user)
      )

    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data.detail)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen grid md:grid-cols-2 bg-white">

      {/* Lado institucional */}
      <section className="hidden md:flex flex-col justify-between bg-green-800 p-12 text-white">

        <div className="flex items-center gap-3">
          <Sprout size={32} />
          <span className="text-xl font-semibold">
            Associação Rural
          </span>
        </div>

        <div className="max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">
            Conectando pessoas,
            <span className="text-green-300">
              {' '}fortalecendo o campo.
            </span>
          </h1>

          <p className="mt-6 text-green-100 text-lg">
            Uma plataforma para facilitar a gestão,
            organização e desenvolvimento da nossa associação.
          </p>
        </div>

        <p className="text-sm text-green-200">
          © 2026 Associação Rural. Todos os direitos reservados.
        </p>

      </section>

      {/* Lado do formulário */}
      <section className="flex items-center justify-center p-6 sm:p-12">

        <div className="w-full max-w-md">

          <div className="mb-10">
            <div className="flex items-center gap-2 text-green-700 md:hidden mb-8">
              <Sprout size={28} />
              <span className="font-semibold text-lg">
                Associação Rural
              </span>
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              Bem-vindo de volta!
            </h2>

            <p className="mt-2 text-slate-500">
              Entre com suas credenciais para acessar o sistema.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>

            {/* E-mail */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-slate-700"
              >
                E-mail
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full h-12 rounded-lg border border-slate-200 px-4 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-700"
              >
                Senha
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full h-12 rounded-lg border border-slate-200 px-4 pr-12 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-green-700"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Botão */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-lg bg-green-700 text-white font-semibold transition hover:bg-green-800 cursor-pointer"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
            {error && (
              <p className='text-sm text-red-600'>
                {error}
              </p>
            )}

          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Sistema de gerenciamento da associação
          </p>

        </div>

      </section>

    </main>
  )
}

export default Login