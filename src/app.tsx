/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
import { ThemeProvider } from './context/theme-context';
import { Header } from './components/header/header';
import { ProductList } from './components/product-list/product-list';
import { UI_TEXT } from './constants/ui';
import styles from './app.module.css';

export const App = () => {
  return (
    <ThemeProvider>
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <h1 className={styles.heading}>{UI_TEXT.appTitle}</h1>
          <ProductList />
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;
