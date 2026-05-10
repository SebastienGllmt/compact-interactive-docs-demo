import type {ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import styles from './styles.module.css';

interface GameEmbedProps {
  slug: string;
  title: string;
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

export default function GameEmbed({slug, title, height = 600}: GameEmbedProps): ReactNode {
  const src = `https://example.com/games/${slug}`;
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>
        <span>Play: {title}</span>
        <PostDate />
      </div>
      <iframe
        src={src}
        title={`${title} game`}
        className={styles.frame}
        style={{height}}
        allow="fullscreen"
      />
    </div>
  );
}
