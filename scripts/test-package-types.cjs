const { spawnSync } = require('child_process');
const path = require('path');

const tsc = require.resolve('typescript/bin/tsc');
const config = path.resolve(__dirname, '..', 'tests', 'types', 'tsconfig.json');

for (const [module, resolution] of [['Node16', 'node16'], ['NodeNext', 'nodenext'], ['ESNext', 'bundler']]) {
  console.log(`Checking package declarations with ${resolution} resolution`);
  const result = spawnSync(process.execPath, [tsc, '-p', config, '--module', module, '--moduleResolution', resolution], {
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
