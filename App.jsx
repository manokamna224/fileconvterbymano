import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import LoginPage from './LoginPage'
import SignUpPage from './SignUpPage'
import ForgotPasswordPage from './ForgotPasswordPage'
import ConverterPage from './ConverterPage'

export default function App() {
  const [page, setPage] = useState('converter') // converter | login | signup | forgot
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u))
    return unsub
  }, [])

  if (page === 'login')
    return (
      <LoginPage
        onLogin={() => setPage('converter')}
        onSignUp={() => setPage('signup')}
        onForgot={() => setPage('forgot')}
      />
    )

  if (page === 'signup')
    return <SignUpPage onBack={() => setPage('login')} onSignUp={() => setPage('converter')} />

  if (page === 'forgot')
    return <ForgotPasswordPage onBack={() => setPage('login')} />

  return <ConverterPage user={user} onLoginClick={() => setPage('login')} onLogout={() => setPage('converter')} />
}
