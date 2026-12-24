import React, { useState } from 'react';
import { Activity, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AuthScreen: React.FC = () => {
  const { login, register, loginDemo } = useAuth();
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [primarySport, setPrimarySport] = useState('BASKETBALL');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isRegister = mode === 'REGISTER';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (loading) return;
    if (isRegister && !name.trim()) {
      setError('Introduce tu nombre para continuar.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (isRegister) await register(email.trim(), name.trim(), password, primarySport);
      else await login(email.trim(), password);
    } catch (err) {
      const message = err instanceof Error ? err.message.toLowerCase() : '';
      if (message.includes('invalid login credentials') || message.includes('invalid_credentials')) {
        setError('Correo o contraseña incorrectos. Revisa tus datos e inténtalo de nuevo.');
      } else if (message.includes('already registered') || message.includes('already_exists')) {
        setError('Ya existe una cuenta con este correo. Inicia sesión para continuar.');
      } else if (message.includes('email not confirmed')) {
        setError('Confirma tu correo desde el enlace que te hemos enviado antes de iniciar sesión.');
      } else if (message.includes('password should be at least')) {
        setError('La contraseña debe tener al menos 6 caracteres.');
      } else {
        setError('No se ha podido completar el acceso. Revisa tu conexión e inténtalo de nuevo.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="entry-page">
      <section className="entry-card" aria-labelledby="auth-title">
        <div className="entry-brand"><Activity size={24} aria-hidden="true" /> Sports Bioenergetics</div>
        <p className="entry-intro">Nutrición y entrenamiento, en tu día a día.</p>
        <div className="auth-modes" role="group" aria-label="Acceso a tu cuenta">
          {(['LOGIN', 'REGISTER'] as const).map((value) => (
            <button key={value} type="button" aria-pressed={mode === value} disabled={loading}
              onClick={() => { setMode(value); setError(null); }}>
              {value === 'LOGIN' ? 'Iniciar sesión' : 'Crear cuenta'}
            </button>
          ))}
        </div>
        <h1 id="auth-title" className="entry-title">{isRegister ? 'Tu punto de partida.' : 'Vuelve a tu ritmo.'}</h1>
        <p className="entry-intro">{isRegister
          ? 'Crea tu cuenta. Después definiremos tus objetivos paso a paso.'
          : 'Accede a tus comidas, tus entrenamientos y tu progreso.'}</p>
        {error && <p className="feedback-error" id="auth-error" role="alert">{error}</p>}
        <form className="entry-form" onSubmit={handleSubmit} aria-busy={loading} aria-describedby={error ? 'auth-error' : undefined}>
          <fieldset disabled={loading}>
            {isRegister && <label htmlFor="auth-name-input">Nombre
              <input id="auth-name-input" name="name" autoComplete="name" value={name}
                onChange={(event) => setName(event.target.value)} required />
            </label>}
            <label htmlFor="auth-email-input">Correo electrónico
              <input id="auth-email-input" name="email" type="email" autoComplete="email" autoCapitalize="none"
                value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label htmlFor="auth-password-input">Contraseña
              <input id="auth-password-input" name="password" type="password" minLength={6}
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                value={password} onChange={(event) => setPassword(event.target.value)} required
                aria-describedby={isRegister ? 'password-hint' : undefined} />
            </label>
            {isRegister && <>
              <p id="password-hint" className="field-hint">Al menos 6 caracteres.</p>
              <label htmlFor="auth-sport-select">Deporte principal
                <select id="auth-sport-select" value={primarySport} onChange={(event) => setPrimarySport(event.target.value)}>
                  <option value="BASKETBALL">Baloncesto</option>
                  <option value="STRENGTH">Entrenamiento de fuerza</option>
                  <option value="HYBRID">Baloncesto y fuerza</option>
                </select>
              </label>
            </>}
            <button className="btn-scoreboard" type="submit">
              {loading ? (isRegister ? 'Creando cuenta…' : 'Iniciando sesión…') : (isRegister ? 'Crear cuenta' : 'Iniciar sesión')}
              {!loading && <ArrowRight size={18} aria-hidden="true" />}
            </button>
          </fieldset>
        </form>
        <div className="entry-footer">
          <button type="button" className="btn-action-pill" disabled={loading} onClick={() => loginDemo()}>
            Acceso de demostración
          </button>
        </div>
      </section>
    </main>
  );
};
