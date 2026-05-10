import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import BlogPostItemHeaderAuthors from '@theme/BlogPostItem/Header/Authors';

import styles from './styles.module.css';

export default function BlogPostItemHeader(): ReactNode {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {permalink, title} = metadata;

  if (isBlogPostPage) {
    return <BlogPostItemHeaderAuthors />;
  }

  return (
    <header>
      <h2 className={styles.title}>
        <Link to={permalink}>{title}</Link>
      </h2>
      <BlogPostItemHeaderAuthors />
    </header>
  );
}
