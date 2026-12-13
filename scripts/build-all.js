const { spawnSync } = require('child_process');

const partners = [
  'partner1',
  'partner2',
  'partner3',
  'partner4'
];

const command = process.platform === 'win32' ? 'npx.cmd' : 'npx';

for (const partner of partners) {

  console.log('\n====================================');
  console.log(`Building ${partner}...`);
  console.log('====================================\n');

  const result = spawnSync(
    command,
    ['ng', 'build', `--configuration=${partner}`],
    {
      stdio: 'inherit',
      shell: false
    }
  );

  if (result.status !== 0) {
    console.error(`\nBuild failed for ${partner}. Stopping.`);
    process.exit(result.status || 1);
  }

  console.log(`\n${partner} build completed successfully.`);
}

console.log('\nAll partner builds completed successfully!');