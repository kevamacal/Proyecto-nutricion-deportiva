import type { CalculatedTargetsData } from '../../types/flow';
import { ArrowRight, Activity } from 'lucide-react';

interface TargetsConfirmationProps {
  targets: CalculatedTargetsData;
  onConfirm: () => void;
}

const formatTarget = (value: number) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1 }).format(value);

export function TargetsConfirmation({ targets, onConfirm }: TargetsConfirmationProps) {
  return (
    <main className="entry-page">
      <section className="entry-card" aria-labelledby="targets-title">
        <div className="entry-brand"><Activity size={24} aria-hidden="true" /> Sports Bioenergetics</div>
        <p className="entry-intro">Tu alimentación tiene un punto de partida.</p>
        <h1 id="targets-title" className="entry-title">Tus objetivos diarios.</h1>
        <p className="entry-intro">Estimados a partir de tu perfil y tu actividad habitual. Los entrenamientos que registres se tendrán en cuenta en tu seguimiento diario.</p>
        <dl className="targets-ledger">
          <div className="target-energy"><dt>Energía diaria</dt><dd>{formatTarget(targets.calories_target_kcal)} <span>kcal</span></dd></div>
          <div><dt>Proteínas</dt><dd>{formatTarget(targets.protein_target_g)} g</dd></div>
          <div><dt>Carbohidratos</dt><dd>{formatTarget(targets.carbs_target_g)} g</dd></div>
          <div><dt>Grasas</dt><dd>{formatTarget(targets.fat_target_g)} g</dd></div>
        </dl>
        <details className="target-details">
          <summary>Cómo se estiman tus necesidades</summary>
          <p>La estimación combina tu energía en reposo, tu rutina diaria y el objetivo que has elegido.</p>
          <dl className="targets-ledger">
            <div><dt>Energía en reposo</dt><dd>{formatTarget(targets.bmr_kcal)} kcal</dd></div>
            <div><dt>Gasto diario de base</dt><dd>{formatTarget(targets.base_tdee_kcal)} kcal</dd></div>
          </dl>
        </details>
        <button type="button" className="btn-scoreboard entry-submit" onClick={onConfirm}>
          Confirmar objetivos <ArrowRight size={18} aria-hidden="true" />
        </button>
      </section>
    </main>
  );
}
