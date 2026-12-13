// Índice único de guías: las más recientes primero.
import { ARTICLES as CTFL_ARTICLES } from './articles_data';
import { AUTOMATION_ARTICLES } from './articles_automation';
import { PRACTICE_ARTICLES } from './articles_practice';

export const ARTICLES = [...PRACTICE_ARTICLES, ...AUTOMATION_ARTICLES, ...CTFL_ARTICLES];

export default ARTICLES;
