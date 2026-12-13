
const { spawn } = require('child_process');

const partners = [
  'partner1',
  'partner2',
  'partner3',
  'partner4'
];

const processes = [];

partners.forEach((partner, index) => {

  const port = 4201 + index;

  console.log(`Starting ${partner} on port ${port}`);

  const child = spawn(
    'cmd.exe',
    [
      '/c',
      'npx ng serve --configuration=' + partner + ' --port=' + port
    ],
    {
      stdio: 'inherit',
      windowsVerbatimArguments: true
    }
  );

  processes.push(child);

  child.on('error', (error) => {
    console.error(`Error starting ${partner}:`, error.message);
  });

  child.on('exit', (code) => {
    console.log(`${partner} stopped with code ${code}`);
  });

});

function stopAll() {
  console.log('\nStopping all Angular servers...');

  processes.forEach((child) => {
    if (child.pid) {
      spawn('taskkill', ['/pid', child.pid, '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true
      });
    }
  });

  process.exit(0);
}

process.on('SIGINT', stopAll);
process.on('SIGTERM', stopAll);
