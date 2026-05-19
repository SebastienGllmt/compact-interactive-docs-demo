import type {ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

interface GameEmbedProps {
  slug: string;
  title: string;
  src?: string;
  height?: number;
}

function PostDate(): ReactNode {
  const {metadata} = useBlogPost();
  const dateTimeFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return (
    <time className={styles.date} dateTime={metadata.date}>
      {dateTimeFormat.format(new Date(metadata.date))}
    </time>
  );
}

export default function GameEmbed({
  slug,
  title,
  src,
  height = 600,
}: GameEmbedProps): ReactNode {
  const frameSrc = src ?? `https://example.com/games/${slug}`;
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>
        <span className={styles.labelLeft}>
          <span className={styles.labelTitle}>{title}</span>
          <span className={styles.labelDot}>·</span>
          <span className={styles.labelKind}>Live demonstration</span>
        </span>
        <span className={styles.labelRight}>
          <span className={styles.labelStatus}>● PLAYABLE</span>
          <span className={styles.labelDot}>·</span>
          <PostDate />
        </span>
      </div>
      <iframe
        src={frameSrc}
        title={`${title} game`}
        className={styles.frame}
        style={{height}}
        allow="fullscreen"
      />
      <div className={styles.caption}>
        <span className={styles.captionLeft}>click frame to play</span>
        <span className={styles.captionRight}>how it was built ↓</span>
      </div>
    </div>
  );
}
