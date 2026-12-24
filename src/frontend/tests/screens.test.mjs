import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Public dummy configuration: server rendering must never call Supabase.
process.env.VITE_SUPABASE_URL = 'https://example.supabase.co';
process.env.VITE_SUPABASE_ANON_KEY = 'test-public-key';
const server = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
after(() => server.close());
const { Screen } = await server.ssrLoadModule('/tests/fixtures.tsx');
const render = (screen) => renderToStaticMarkup(React.createElement(Screen, { screen }));

test('a day without logs offers actions and does not render the calorie ledger', () => {
  // Deliberately pass nonzero fixtures: state, not zero values, selects the view.
  const empty = render('empty');
  const active = render('active');
  assert.match(empty, /Empieza tu día/);
  assert.match(empty, /Registrar comida/);
  assert.match(empty, /Registrar entrenamiento/);
  assert.doesNotMatch(empty, /Calorías Restantes Hoy/);
  assert.match(active, /Calorías Restantes Hoy/);
  assert.doesNotMatch(active, /Empieza tu día/);
});

test('onboarding collects profile information separately from confirmed targets', () => {
  const profile = render('profile');
  const confirmation = render('targets');
  assert.match(profile, /¿Cuál es tu edad/);
  assert.doesNotMatch(profile, /Confirmar objetivos/);
  assert.match(confirmation, /Confirmar objetivos/);
  assert.match(confirmation, /Proteínas/);
  assert.doesNotMatch(confirmation, /wizard-age-input/);
});

test('account access uses production actions and browser autofill', () => {
  const auth = render('auth');
  assert.match(auth, /Iniciar sesión/);
  assert.match(auth, /autoComplete="current-password"/i);
  assert.doesNotMatch(auth, /probar|Supabase|LLM/i);
});
