import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Non Linear Wiki',
  description: 'Write, test, and publish interactive stories with Non Linear.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  sitemap: { hostname: 'https://wiki.nonlinearstory.com' },
  head: [
    ['link', { rel: 'icon', href: '/brand/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#79dff4' }],
  ],
  themeConfig: {
    logo: { src: '/brand/logo.svg', alt: '' },
    siteTitle: 'NON LINEAR',
    search: {
      provider: 'local',
      options: {
        _render(source, env, md) {
          const tokens = md.parse(source, env);
          if (env.frontmatter?.search === false) return '';
          const searchable = tokens.filter(
            (token) => !['fence', 'code_block'].includes(token.type),
          );
          return md.renderer.render(searchable, md.options, env);
        },
      },
    },
    nav: [
      { text: 'Wiki', link: '/' },
      { text: 'Editor guide', link: '/guide/getting-started' },
      { text: 'API', link: '/api/' },
      { text: 'Storytelling', link: '/principles/' },
      { text: 'Open Non Linear', link: 'https://nonlinearstory.com' },
    ],
    sidebar: [
      {
        text: 'Editor guide',
        items: [
          { text: 'Getting started', link: '/guide/getting-started' },
          { text: 'Story Flow', link: '/guide/story-flow' },
          { text: 'Conversations', link: '/guide/conversations' },
          { text: 'Story State', link: '/guide/story-state' },
          { text: 'People', link: '/guide/people' },
          { text: 'Places', link: '/guide/places' },
          { text: 'Facts', link: '/guide/facts' },
          { text: 'Inventory', link: '/guide/inventory' },
          { text: 'Actions', link: '/guide/actions' },
          { text: 'Access', link: '/guide/access' },
          { text: 'Preview and editions', link: '/guide/preview-and-editions' },
        ],
      },
      {
        text: 'API reference',
        items: [
          { text: 'Overview and availability', link: '/api/' },
          { text: 'Native v5 HTTP', link: '/api/native-v5' },
          { text: 'Native resource catalog', link: '/api/native-resources' },
          { text: 'Choices and state branches', link: '/api/authoring-v5' },
          { text: 'Artwork and audio collections', link: '/api/collections' },
          { text: 'Script decorators', link: '/api/decorators' },
          { text: 'Compatibility endpoints', link: '/api/endpoints' },
          { text: 'HTTP conventions', link: '/api/http-contract' },
          { text: 'Native schemas and versions', link: '/api/versioning' },
          { text: 'Concurrency and retries', link: '/api/concurrency' },
          { text: 'Resource queries and patches', link: '/api/resources' },
          { text: 'Media delivery', link: '/api/media' },
          { text: 'Author tokens', link: '/api/author-tokens' },
          { text: 'Authoring MCP v5', link: '/api/mcp' },
          {
            text: 'Authentication and permissions',
            link: '/api/authentication',
          },
          { text: 'Read and save stories', link: '/api/stories' },
          { text: 'Preview and reading', link: '/api/preview' },
          {
            text: 'Choose your own player',
            link: '/api/choose-your-own-player',
          },
          { text: 'Player access', link: '/api/player-access' },
          { text: 'Working with AI editors', link: '/api/ai-editors' },
          { text: 'Errors and conflicts', link: '/api/errors' },
        ],
      },
      {
        text: 'Storytelling principles',
        items: [
          { text: 'Start with a readable journey', link: '/principles/' },
          { text: 'Structures and scope', link: '/principles/structures' },
          { text: 'Meaningful choices', link: '/principles/choices' },
          { text: 'State and consequences', link: '/principles/state' },
          { text: 'Dialogue and pacing', link: '/principles/dialogue' },
          { text: 'Testing a branching story', link: '/principles/testing' },
        ],
      },
      {
        text: 'About this wiki',
        items: [
          { text: 'Contributing', link: '/contributing' },
          { text: 'Review status', link: '/review-status' },
        ],
      },
    ],
    editLink: {
      pattern:
        'https://github.com/bingomanatee/non-linear-wiki/' +
        'edit/main/docs/:path',
      text: 'Suggest an update on GitHub',
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/bingomanatee/non-linear-wiki',
      },
    ],
    footer: {
      message: 'Non Linear documentation · Files in GitHub, no wiki database.',
      copyright: '© 2026 Non Linear. See the repository for content rights.',
    },
  },
});
