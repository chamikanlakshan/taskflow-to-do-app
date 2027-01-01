import { useState } from 'react'

function LoginForm({ apiUrl, onAuthSuccess }) {
    const [isRegister, setIsRegister] = useState(false)
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            if (isRegister) {
                const regRes = await fetch(`${apiUrl}/api/register/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, password }),
                })
                if (!regRes.ok) {
                    const errData = await regRes.json()
                    const firstMsg = Object.values(errData).flat()[0] || 'Registration failed'
                    setError(firstMsg)
                    setLoading(false)
                    return
                }
            }

            const tokenRes = await fetch(`${apiUrl}/api/token/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            })
            const tokenData = await tokenRes.json()

            if (!tokenRes.ok) {
                setError(tokenData.detail || 'Invalid username or password')
                setLoading(false)
                return
            }

            onAuthSuccess(tokenData.access, username)
        } catch {
            setError('Could not connect to the server. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="div-container">
            <div className='text-center mb-3'>
                <h1 className='h3 fw-bold mb-1'>
                    TaskFlow
                </h1>
                <p className='text-white opacity-75 mb-0'>
                    {isRegister ? 'Set up your task list' : 'Sign in to your tasks'}
                </p>
            </div>

            {error && (
                <div className='alert alert-danger py-2 text-center small rounded-3'>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className='d-flex flex-column gap-3'>
                <div>
                    <label htmlFor='auth-username' className='form-label text-white fw-medium'>
                        Username
                    </label>
                    <input id='auth-username' className='form-control task-input'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} required />
                </div>

                {isRegister && (
                    <div>
                        <label htmlFor='auth-email' className='form-label text-white fw-medium'>
                            Email {' '}
                            <span className='opacity-50 fw-normal'>
                                (optional)
                            </span>
                        </label>
                        <input id='auth-email' type='email' className='form-control task-input'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>

                )}

                <div>
                    <label htmlFor='auth-password' className='form-label text-white fw-medium'>
                        Password
                    </label>
                    <input id='auth-password' type='password' className='form-control task-input'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={isRegister ? 6 : undefined} required />
                </div>

                <button className='btn add-btn fw-medium rounded-3 py-2 mt-2' type='submit' disabled={loading}>
                    {loading ? 'Please wait...' : isRegister ? 'Sign Up' : 'Log In'}
                </button>
            </form>

            <div className='text-center mt-4 pt-3 border-top border-light border-opacity-25'>
                <small className='text-white opacity-75'>
                    {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button className='auth-switch-btn btn btn-link btn-sm p-0' type='button'
                        onClick={() => { setIsRegister((prev) => !prev); setError('') }}>
                        {isRegister ? 'Log In' : 'Sign Up'}
                    </button>
                </small>
            </div>
        </div>
    )
}

export default LoginForm
