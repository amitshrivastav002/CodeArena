import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../AuthContext'

export default function ProtectedRoute({ adminOnly }: { adminOnly?: boolean }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <p>Loading...</p>
  // Guests stay on the page and are invited to log in, instead of being redirected.
  if (!user) {
    return (
      <div className="mx-auto mt-16 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-[#e8edff]">Log in to see this page</h1>
        <p className="mt-2 text-slate-600">Sign in to track your progress, submissions and rank on the leaderboard.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/login" state={{ from: location.pathname }} className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-500">Log in</Link>
          <Link to="/register" state={{ from: location.pathname }} className="rounded-lg border border-slate-300 px-5 py-2 font-medium text-[#e8edff] transition hover:bg-white/10">Sign up</Link>
        </div>
      </div>
    )
  }
  if (adminOnly && user.role !== 'admin') return <p role="alert">You do not have access to this page.</p>
  return <Outlet />
}
