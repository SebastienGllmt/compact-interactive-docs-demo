import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

interface Game {
  slug: string;
  title: string;
  description: string;
  image: string;
}

const games: Game[] = [
  {
    slug: 'kachina',
    title: 'Kachina',
    description:
      'Browser-native gameplay with sponsored transactions, commit-reveal moves, and a shared lobby.',
    image: '/img/games/kachina.png',
  },
  {
    slug: 'dust-to-dust',
    title: 'Dust to Dust',
    description:
      'Time-based quests with tradeable characters. Build your deck of characters to battle through dungeons.',
    image: '/img/games/dust-to-dust.png',
  },
  {
    slug: 'blockkart',
    title: 'BlockKart',
    description:
      'Combining Midnight with Arbitrum finality to build a snappy racing loop with an onchain leaderboard.',
    image: '/img/games/blockkart.png',
  },
  {
    slug: 'safe-solver',
    title: 'Safe Solver',
    description:
      'Many small onchain actions per round leaning on Arbitrum finality for a responsive feel.',
    image: '/img/games/safe-solver.png',
  },
  {
    slug: 'go-fish',
    title: 'Go Fish',
    description:
      'Mental poker and MPC-style card shuffling for a simple card game.',
    image: '/img/games/go-fish.png',
  },
  {
    slug: 'werewolf',
    title: 'Werewolf',
    description:
      'N-player social deduction with a host-facilitated flow tuned for performance at scale.',
    image: '/img/games/werewolf.png',
  },
];

function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

function HomepageHeader(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className={clsx('container', styles.heroInner)}>
        <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
          {siteConfig.tagline}
        </p>
      </div>
    </header>
  );
}

function GameCard({game, index}: {game: Game; index: number}): ReactNode {
  const code = `A-${pad2(index + 1)}`;
  return (
    <Link to={`/blog/${game.slug}`} className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.cardCode}>{code}</span>
        <span className={styles.cardStatus}>● PLAYABLE</span>
      </div>
      <img
        className={styles.cardImage}
        src={game.image}
        alt={`${game.title} cover`}
        loading="lazy"
      />
      <div className={styles.cardBody}>
        <div className={styles.cardFig}>
          <span>FIG. {pad2(index + 1)}</span>
          <span className={styles.cardFigDot}>·</span>
          <span>Live demonstration</span>
        </div>
        <Heading as="h3" className={styles.cardTitle}>
          {game.title}
        </Heading>
        <p className={styles.cardDescription}>{game.description}</p>
      </div>
    </Link>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main className="container">
        <section className={styles.grid}>
          {games.map((game, i) => (
            <GameCard key={game.slug} game={game} index={i} />
          ))}
        </section>
      </main>
    </Layout>
  );
}
