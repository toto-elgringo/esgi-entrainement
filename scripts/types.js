import { spawnSync } from 'node:child_process';

const VERSION_TYPESCRIPT = '5.9.3';
const NOMS_CASSES = ['TS2304', 'TS2305', 'TS2448', 'TS2451', 'TS2552', 'TS2588', 'TS2614', 'TS2724', 'TS6133', 'TS6192'];
const GLOBAUX_DE_NODE = /Cannot find name '(?:Buffer|process|setImmediate|clearImmediate)'/;
const IMPORT_LOCAL = /TS2307: Cannot find module '\./;
const DANS_LES_TESTS = /^tests\/.*TS6133/;

const { stdout, error } = spawnSync(
  `npx --yes -p typescript@${VERSION_TYPESCRIPT} tsc -p jsconfig.json --pretty false --noUnusedLocals --noUnusedParameters`,
  { encoding: 'utf8', shell: true, maxBuffer: 32 * 1024 * 1024 },
);

if (error || typeof stdout !== 'string') {
  console.error(`Vérification impossible : ${error?.message}`);
  process.exit(1);
}

const erreurs = stdout.split(/\r?\n/).filter((ligne) => /error TS\d+/.test(ligne));
if (erreurs.length === 0 && stdout.trim() !== '') {
  console.error(stdout);
  process.exit(1);
}
const graves = erreurs.filter((ligne) => (NOMS_CASSES.some((code) => ligne.includes(`${code}:`)) || IMPORT_LOCAL.test(ligne)) && !GLOBAUX_DE_NODE.test(ligne) && !DANS_LES_TESTS.test(ligne));

if (process.argv.includes('--tout')) console.log(erreurs.join('\n'));
for (const ligne of graves) console.error(ligne);
console.log(`${graves.length} nom(s) cassé(s) ou inutile(s) (bloquant), ${erreurs.length} remarque(s) de type en tout (npm run types -- --tout pour les lire).`);
process.exitCode = graves.length > 0 ? 1 : 0;
