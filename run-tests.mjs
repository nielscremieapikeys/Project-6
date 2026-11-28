import { register } from 'node:module';
import { pathToFileURL } from 'node:url';
register('./addon-loader.mjs', pathToFileURL('./addon-loader.mjs'));
await import('./test.mjs');
