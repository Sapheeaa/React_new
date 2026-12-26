/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { ProductList } from './components/product-list/product-list';
import { CartSummary } from './components/cart-summary/Cart-summary';
import { UI_TEXT } from './constants/ui';

export function App() {
  return (
    <main style={{ padding: '2rem', display: 'flex', gap: '2rem' }}>
      <div style={{ flex: 1 }}>
        <h1>{UI_TEXT.appTitle}</h1>
        <ProductList />
      </div>
      <CartSummary />
    </main>
  );
}

export default App;
