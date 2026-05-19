import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkDiscordCTA from './src/plugins/remark-discord-cta.mjs';

const config: Config = {
  title: 'Learn Compact with Games',
  tagline: 'Learn tricks to build consumer applications, one game at a time',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://your-docusaurus-site.example.com',
  baseUrl: '/',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          postsPerPage: 1,
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'warn',
          remarkPlugins: [remarkDiscordCTA],
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Learn Compact with Games',
      logo: {
        alt: 'Learn Compact with Games',
        src: 'img/midnight-logo.svg',
      },
      items: [
        {to: '/', label: 'Games', position: 'left'},
      ],
    },
    footer: {
      links: [
        {
          title: 'Series',
          items: [
            {label: 'Games', to: '/'},
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Midnight Discord',
              href: 'https://discord.com/invite/midnightnetwork',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Learn Compact with Games.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
