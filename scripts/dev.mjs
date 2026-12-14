import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const command = isWindows ? 'cmd.exe' : 'npm';

const PROCESSES = [
  {
    name: 'server',
    color: '\x1b[32m',
    args: isWindows
      ? ['/d', '/s', '/c', 'npm', '--prefix', 'server', 'run', 'dev']
      : ['--prefix', 'server', 'run', 'dev'],
  },
  {
    name: 'client',
    color: '\x1b[36m',
    args: isWindows
      ? ['/d', '/s', '/c', 'npm', '--prefix', 'client', 'run', 'dev']
      : ['--prefix', 'client', 'run', 'dev'],
  },
];

const RESET = '\x1b[0m';
const children = [];
let shuttingDown = false;

function prefixLines(label, color, chunk, targetStream) {
  const text = chunk.toString();
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (line === '' && i === lines.length - 1) continue;
    targetStream.write(`${color}[${label}]${RESET} ${line}\n`);
  }
}

function terminateChild(child) {
  if (!child || child.killed || child.exitCode !== null) return;

  if (isWindows && child.pid) {
    spawn('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
      stdio: 'ignore',
    });
  } else {
    child.kill('SIGTERM');
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return;
  shuttingDown = true;

  for (const child of children) {
    terminateChild(child);
  }

  setTimeout(() => {
    process.exit(exitCode);
  }, 250);
}

for (const proc of PROCESSES) {
  const child = spawn(command, proc.args, {
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  children.push(child);

  child.stdout.on('data', (chunk) => {
    prefixLines(proc.name, proc.color, chunk, process.stdout);
  });

  child.stderr.on('data', (chunk) => {
    prefixLines(proc.name, proc.color, chunk, process.stderr);
  });

  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.error(
        `[${proc.name}] exited unexpectedly with code ${code ?? 0}. Stopping remaining services...`
      );
      shutdown(code ?? 1);
    }
  });
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
