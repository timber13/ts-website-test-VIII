import './styles.css';
export const metadata = { title:'Touch Switzerland — Résultats', description:'Résultats, Classement, Photos' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="fr"><body>{children}</body></html>);
}
