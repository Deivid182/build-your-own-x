#!/usr/bin/env node
import arg from 'arg';
import chalk from 'chalk';
import path from 'path';
import { readFileSync } from 'fs';
import { packageUp } from 'package-up';
import { getConfig } from '../src/config/config-mgr.js';
import { start } from '../src/commands/start.js';
import { logger } from '../src/lib/logger.js';

const log = logger('CLI');

function usage() {
  log.info('Usage: my-tool [options]');
  log.info('Options:');
  log.info('  --start       Start the application');
  log.info('  --build       Build the application');
  log.info('  -h, --help    Show help information');
  log.info('  -v, --version Show version information');
}

async function main() {
  try {
    const args = arg({
      "--start": Boolean,
      "--build": Boolean,
      "--help": Boolean,
      "--version": Boolean,
      "-h": "--help",
      "-v": "--version"
    });

    log.debug('Parsed arguments:', args);
    
    // console.log(args["--start"]);
    if (args["--start"]) {
      const config = await getConfig();
      start(config);
    }
    
  } catch (error) {
    log.error("Error parsing arguments:", `${error.message}`);
    usage();
  }
}

main();