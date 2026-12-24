import { Plus, Activity, ShoppingBag } from 'lucide-react';

interface DayStartProps {
  onOpenMeal: () => void;
  onOpenWorkout: () => void;
  onOpenPantry: () => void;
}

export function DayStart({ onOpenMeal, onOpenWorkout, onOpenPantry }: DayStartProps) {
  return (
    <section className="panel-card day-start" aria-labelledby="day-start-title">
      <span className="field-hint">Tu seguimiento diario</span>
      <h2 id="day-start-title">Empieza tu día.</h2>
      <p>Ya tienes tus objetivos. Registra tu primera comida o entrenamiento para empezar a seguir tu progreso de hoy.</p>
      <div className="day-start-actions">
        <button type="button" className="btn-scoreboard" onClick={onOpenMeal}>
          <Plus size={18} aria-hidden="true" /> Registrar comida
        </button>
        <button type="button" className="btn-action-pill" onClick={onOpenWorkout}>
          <Activity size={18} aria-hidden="true" /> Registrar entrenamiento
        </button>
        <button type="button" className="btn-action-pill" onClick={onOpenPantry}>
          <ShoppingBag size={18} aria-hidden="true" /> Ver despensa
        </button>
      </div>
    </section>
  );
}
