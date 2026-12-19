<script>
  import {_} from '../locales/index.ts';

  export let slug;
  export let href;

  const link = slug ? `https://sailfish-docs.pages.dev/${slug}` : href;
</script>

<style>
  a {
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
</style>

<a href={link} title={$_('options.learnMore')} target="_blank" rel="noopener noreferrer">(?)</a>
