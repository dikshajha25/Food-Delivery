import { useEffect, useState } from 'react'

const ToastHub = () => {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const handleToast = (event) => {
      const id = Date.now() + Math.random()
      const payload = {
        id,
        type: event.detail?.type || 'info',
        message: event.detail?.message || 'Updated successfully'
      }

      setToasts((current) => [...current, payload])
      setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id))
      }, 2300)
    }

    window.addEventListener('app-toast', handleToast)
    return () => window.removeEventListener('app-toast', handleToast)
  }, [])

  return (
    <div className="toast-hub" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item ${toast.type}`}>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  )
}

export default ToastHub
