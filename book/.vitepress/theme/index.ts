import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import 'katex/dist/katex.min.css';
import './style.css';
import Layout from './Layout.vue';

export default {
  extends: DefaultTheme,
  Layout
} satisfies Theme;
