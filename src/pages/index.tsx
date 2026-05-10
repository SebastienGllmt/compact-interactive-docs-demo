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
  video: string;
}

const games: Game[] = [
  {
    slug: 'kachina',
    title: 'Kachina',
    description:
      'Browser-native gameplay with sponsored transactions, commit-reveal moves, and a shared lobby.',
    video: '/videos/kachina.mp4',
  },
  {
    slug: 'dust-to-dust',
    title: 'Dust to Dust',
    description:
      'Time-based quests, tradeable characters, and witness functions powering a Phaser-driven world.',
    video: '/videos/dust-to-dust.mp4',
  },
  {
    slug: 'blockkart',
    title: 'BlockKart',
    description:
      'Arbitrum finality plus an effect stream to keep the racing loop snappy, with a global leaderboard.',
    video: '/videos/blockkart.mp4',
  },
  {
    slug: 'safe-solver',
    title: 'Safe Solver',
    description:
      'Many small actions per round leaning on Arbitrum finality for a responsive puzzle feel.',
    video: '/videos/safe-solver.mp4',
  },
  {
    slug: 'go-fish',
    title: 'Go Fish',
    description:
      'Mental poker and MPC-style card shuffling, with a private key fed directly into circuits.',
    video: '/videos/go-fish.mp4',
  },
  {
    slug: 'werewolf',
    title: 'Werewolf',
    description:
      'N-player social deduction with a host-facilitated flow tuned for performance at scale.',
    video: '/videos/werewolf.mp4',
  },
];

function HomepageHeader(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
      </div>
    </header>
  );
}

function GameCard({game}: {game: Game}): ReactNode {
  return (
    <Link to={`/blog/${game.slug}`} className={styles.card}>
      <video
        className={styles.cardVideo}
        src={game.video}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
      />
      <div className={styles.cardBody}>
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
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </section>
      </main>
    </Layout>
  );
}
