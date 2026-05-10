import {type ReactNode} from 'react';
import styles from './styles.module.css';

interface GameRailProps {
  slug: string;
}

const PANELS: {id: string; label: string; path: string}[] = [
  {id: 'leaderboard', label: 'Leaderboard', path: 'leaderboard'},
  {id: 'achievements', label: 'Achievements', path: 'achievements'},
];

export default function GameRail({slug}: GameRailProps): ReactNode {
  return (
    <div className={styles.stack}>
      {PANELS.map((panel) => (
        <section key={panel.id} className={styles.panel}>
          <div className={styles.label}>{panel.label}</div>
          <iframe
            src={`https://example.com/${panel.path}/${slug}`}
            title={`${slug} ${panel.label}`}
            className={styles.frame}
          />
        </section>
      ))}
    </div>
  );
}
