import { createRoot } from 'react-dom/client'
import './index.css'
import { AppRouter } from './app/router'
import { AuthProvider } from './auth/ui/AuthProvider'

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <AppRouter />
  </AuthProvider>,
)
