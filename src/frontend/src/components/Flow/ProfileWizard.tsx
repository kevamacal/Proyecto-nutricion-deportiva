import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { UserProfileStateData } from '../../types/flow';
import { ArrowLeft, ArrowRight, Check, Activity } from 'lucide-react';

import { useAuth } from '../../context/AuthContext';

interface ProfileWizardProps {
  onComplete: (data: Required<UserProfileStateData>) => void | Promise<void>;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -50 : 50,
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: [0.65, 0, 0.35, 1] as const,
    },
  }),
};

export const ProfileWizard: React.FC<ProfileWizardProps> = ({ onComplete }) => {
  const { user } = useAuth();
  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const totalSteps = 6;
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<UserProfileStateData>>({
    user_id: user?.id || 'demo-user-id',
  });

  const isStepValid = (): boolean => {
    switch (step) {
      case 1:
        return typeof formData.age === 'number' && formData.age >= 14 && formData.age <= 99;
      case 2:
        return !!formData.gender;
      case 3:
        return typeof formData.weight_kg === 'number' && formData.weight_kg > 0 && formData.weight_kg <= 300;
      case 4:
        return typeof formData.height_cm === 'number' && formData.height_cm > 0 && formData.height_cm <= 300;
      case 5:
        return !!formData.activity_level;
      case 6:
        return !!(formData.body_composition_goal);
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (!isStepValid() || saving) return;
    setError(null);
    if (step < totalSteps) {
      setDirection(1);
      setStep((prev) => prev + 1);
    } else {
      setSaving(true);
      try {
        await onComplete(formData as Required<UserProfileStateData>);
      } catch {
        setError('No se han podido calcular tus objetivos. Revisa tu conexión y vuelve a intentarlo.');
      } finally {
        setSaving(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setDirection(-1);
      setStep((prev) => prev - 1);
    }
  };

  const progressPct = (step / totalSteps) * 100;

  return (
    <main className="entry-page">
      {/* Profile progress */}
      <div
        role="progressbar"
        aria-label="Progreso del perfil"
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={step}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--line-graphite)',
          zIndex: 100,
        }}
      >
        <motion.div
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'var(--accent-ember)',
            boxShadow: '0 0 12px var(--accent-ember-glow)',
          }}
        />
      </div>

      <section className="entry-card" aria-label="Tu perfil nutricional" aria-busy={saving}>
        <div className="entry-brand"><Activity size={24} aria-hidden="true" /> Sports Bioenergetics</div>
        <p className="entry-intro">Tu perfil nutricional, paso a paso.</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
          <span className="brand-badge">
            Paso {step} de {totalSteps}
          </span>
          {step > 1 && (
            <button
              type="button"
              disabled={saving}
              onClick={handleBack}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--ink-muted)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              <ArrowLeft size={16} /> Atrás
            </button>
          )}
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {/* STEP 1: Edad */}
            {step === 1 && (
              <div>
                <h1 className="entry-title">
                  ¿Cuál es tu edad?
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  Con la edad podemos estimar la energía que necesitas en reposo.
                </p>
                <input
                  id="wizard-age-input"
                  type="number"
                  min="14"
                  max="99"
                  value={formData.age ?? ''}
                  placeholder="Ej: 25"
                  aria-label="Edad"
                  onChange={(e) => {
                    const val = Number.parseInt(e.target.value, 10);
                    setFormData({ ...formData, age: Number.isNaN(val) ? undefined : val });
                  }}
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'var(--bg-court)',
                    border: '1px solid var(--line-heavy)',
                    color: 'var(--accent-ember)',
                    fontSize: '2.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                />
              </div>
            )}

            {/* STEP 2: Sexo */}
            {step === 2 && (
              <div>
                <h1 className="entry-title">
                  Sexo biológico
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  Nos ayuda a ajustar la estimación de tus necesidades de energía.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <button
                    type="button"
                    disabled={saving}
                    aria-pressed={formData.gender === 'male'}
                    onClick={() => setFormData({ ...formData, gender: 'male' })}
                    className={`btn-action-pill ${formData.gender === 'male' ? 'primary' : ''}`}
                    style={{ padding: '1.5rem', justifyContent: 'center', fontSize: '1.1rem' }}
                  >
                    ♂ Masculino
                  </button>
                  <button
                    type="button"
                    aria-pressed={formData.gender === 'female'}
                    onClick={() => setFormData({ ...formData, gender: 'female' })}
                    className={`btn-action-pill ${formData.gender === 'female' ? 'primary' : ''}`}
                    style={{ padding: '1.5rem', justifyContent: 'center', fontSize: '1.1rem' }}
                  >
                    ♀ Femenino
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Peso */}
            {step === 3 && (
              <div>
                <h1 className="entry-title">
                  ¿Cuánto pesas (kg)?
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  Usaremos tu peso actual para ajustar tus objetivos de alimentación.
                </p>
                <input
                  id="wizard-weight-input"
                  type="number"
                  step="0.1"
                  value={formData.weight_kg ?? ''}
                  placeholder="Ej: 75.0"
                  aria-label="Peso en kilogramos"
                  onChange={(e) => {
                    const val = Number.parseFloat(e.target.value);
                    setFormData({ ...formData, weight_kg: Number.isNaN(val) ? undefined : val });
                  }}
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'var(--bg-court)',
                    border: '1px solid var(--line-heavy)',
                    color: 'var(--accent-ember)',
                    fontSize: '2.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                />
              </div>
            )}

            {/* STEP 4: Altura */}
            {step === 4 && (
              <div>
                <h1 className="entry-title">
                  ¿Cuál es tu estatura (cm)?
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                  La estatura, junto con tu edad y peso, completa tu perfil.
                </p>
                <input
                  id="wizard-height-input"
                  type="number"
                  step="0.5"
                  value={formData.height_cm ?? ''}
                  placeholder="Ej: 180"
                  aria-label="Estatura en centímetros"
                  onChange={(e) => {
                    const val = Number.parseFloat(e.target.value);
                    setFormData({ ...formData, height_cm: Number.isNaN(val) ? undefined : val });
                  }}
                  style={{
                    width: '100%',
                    padding: '1.2rem',
                    background: 'var(--bg-court)',
                    border: '1px solid var(--line-heavy)',
                    color: 'var(--accent-ember)',
                    fontSize: '2.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    textAlign: 'center',
                  }}
                />
              </div>
            )}

            {/* STEP 5: Nivel de Actividad */}
            {step === 5 && (
              <div>
                <h1 className="entry-title">
                  ¿Cómo es tu día a día?
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Cuéntanos cómo es tu rutina, sin contar los entrenamientos que registrarás aparte.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { key: 'SEDENTARY', label: 'Sedentario (Oficina / Trabajo sentado)' },
                    { key: 'MODERATE', label: 'Moderado (Caminatas / Trabajo activo)' },
                    { key: 'ACTIVE', label: 'Activo (Gran movimiento en el día)' },
                    { key: 'VERY_ACTIVE', label: 'Muy Activo (Trabajo físico pesado)' },
                  ].map((act) => (
                    <button
                      key={act.key}
                      disabled={saving}
                      aria-pressed={formData.activity_level === act.key}
                      type="button"
                      onClick={() => setFormData({ ...formData, activity_level: act.key })}
                      className={`btn-action-pill ${formData.activity_level === act.key ? 'primary' : ''}`}
                      style={{ padding: '1rem 1.25rem', justifyContent: 'flex-start', fontSize: '0.95rem' }}
                    >
                      {act.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 6: Objetivo */}
            {step === 6 && (
              <div>
                <h1 className="entry-title">
                  ¿Cuál es tu objetivo?
                </h1>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Elige el objetivo que quieres seguir con tu alimentación.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { key: 'BULK', label: 'Ganancia muscular' },
                    { key: 'CUT', label: 'Pérdida de grasa' },
                    { key: 'RECOMP', label: 'Recomposición corporal' },
                    { key: 'MAINTAIN', label: 'Mantenimiento' },
                  ].map((g) => (
                    <button
                      key={g.key}
                      disabled={saving}
                      aria-pressed={formData.body_composition_goal === g.key}
                      type="button"
                      onClick={() => setFormData({ ...formData, body_composition_goal: g.key })}
                      className={`btn-action-pill ${(formData.body_composition_goal) === g.key ? 'primary' : ''}`}
                      style={{ padding: '1rem 1.25rem', justifyContent: 'flex-start', fontSize: '0.95rem' }}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {error && <p className="feedback-error" role="alert">{error}</p>}
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleNext}
          disabled={!isStepValid() || saving}
          className="btn-scoreboard"
          style={{
            marginTop: '2rem',
            width: '100%',
            padding: '1rem',
            justifyContent: 'center',
            opacity: isStepValid() ? 1 : 0.5,
            cursor: isStepValid() ? 'pointer' : 'not-allowed',
          }}
        >
          {saving ? 'Calculando objetivos…' : step === totalSteps ? (
            <>
              Ver mis objetivos <Check size={20} />
            </>
          ) : (
            <>
              Siguiente <ArrowRight size={20} />
            </>
          )}
        </motion.button>
      </section>
    </main>
  );
};
