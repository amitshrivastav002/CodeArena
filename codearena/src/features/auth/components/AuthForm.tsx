import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import GoogleButton from './GoogleButton'

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/dashboard'
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const isRegister = mode === 'register'

  const finish = () => navigate(from, { replace: true })

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const get = (k: string) => String(f.get(k) ?? '')
    setBusy(true)
    setError('')
    try {
      if (isRegister) {
        await register({ name: get('name'), username: get('username'), email: get('email'), password: get('password') })
      } else {
        await login(get('email'), get('password'))
      }
      finish()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  const input = 'peer w-full rounded-2xl border-0 bg-[#e8eefc] px-4 pb-2 pt-6 text-base text-[#0b1230] placeholder-transparent shadow-sm focus:outline-2 focus:outline-indigo-400'
  const floatLabel = 'pointer-events-none absolute left-4 top-2 text-xs text-[#64748b]'
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[radial-gradient(ellipse_at_20%_50%,#1e3a8a_0%,#0b1230_45%,#050816_100%)] p-4">
      <form onSubmit={onSubmit} aria-busy={busy} className="animate-fade-up w-full max-w-md space-y-4 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 text-slate-300 shadow-2xl backdrop-blur sm:p-10">
        <div className="flex items-center gap-3 text-white">
          <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-base font-bold shadow-lg shadow-blue-500/30">CA</span>
          <span className="font-semibold">CodeArena</span>
        </div>
        <header className="pb-2 pt-6">
          <h1 className="text-4xl font-bold tracking-tight text-white">{isRegister ? 'Create account' : 'Welcome back'}</h1>
          <p className="mt-2 text-slate-400">{isRegister ? 'Start solving problems on CodeArena.' : 'Sign in to continue to your account.'}</p>
        </header>
        {isRegister && (
          <>
            <div className="relative">
              <input id="name" name="name" autoComplete="name" placeholder=" " required className={input} />
              <label htmlFor="name" className={floatLabel}>Name</label>
            </div>
            <div className="relative">
              <input id="username" name="username" autoComplete="username" placeholder=" " required className={input} />
              <label htmlFor="username" className={floatLabel}>Username</label>
            </div>
          </>
        )}
        <div className="relative">
          <input id="email" name="email" type="email" autoComplete="email" placeholder=" " required autoFocus className={input} />
          <label htmlFor="email" className={floatLabel}>Email address</label>
        </div>
        <div>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              placeholder=" "
              required
              minLength={8}
              aria-describedby={isRegister ? 'password-hint' : undefined}
              className={`${input} pr-14`}
            />
            <label htmlFor="password" className={floatLabel}>Password</label>
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 px-4 text-xs font-medium text-[#64748b] hover:text-indigo-500 focus-visible:outline-2 focus-visible:outline-indigo-400"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {isRegister && <p id="password-hint" className="mt-1 text-xs text-slate-400">At least 8 characters.</p>}
        </div>
        {!isRegister && (
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm font-medium text-blue-400 hover:underline">Forgot password?</Link>
          </div>
        )}
        {error && (
          <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-300">{error}</p>
        )}
        <button
          disabled={busy}
          className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-500 px-4 py-4 font-semibold text-white shadow-lg shadow-blue-600/40 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (isRegister ? 'Creating account…' : 'Signing in…') : isRegister ? 'Create account' : 'Sign in'}
        </button>
        <GoogleButton onDone={finish} onError={setError} />
        <p className="border-t border-white/10 pt-5 text-center text-sm text-slate-400">
          {isRegister ? (
            <>Have an account? <Link to="/login" className="font-semibold text-blue-400 hover:underline">Sign in</Link></>
          ) : (
            <>Don&apos;t have an account? <Link to="/register" className="font-semibold text-blue-400 hover:underline">Sign up</Link></>
          )}
        </p>
      </form>
    </div>
  )
}
