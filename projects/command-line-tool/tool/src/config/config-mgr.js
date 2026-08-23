import chalk from 'chalk';
import { packageUpSync } from 'package-up';
import { readFileSync } from 'fs';
import { cosmiconfigSync } from 'cosmiconfig';
import Ajv from "ajv";
import betterAjvErrors from "better-ajv-errors";

import { logger } from '../lib/logger.js';
import schema from "./schema.json" with { type: 'json' };

const ajv = new Ajv();
const configLoader = cosmiconfigSync('tool');
const log = logger('Config');

/**
 * @typedef {Object} Config
 * @property {number} port - The port number to start the application on
 */

/**
 * Retrieves the configuration object from the nearest package.json file.
 * If no configuration is found, returns a default configuration.
 * @returns {Promise<Config>} The configuration object
 */

export async function getConfig() {

  const result = configLoader.search(process.cwd())

  if (!result) {
    log.warn('Could not find configuration, using default instead');
    return { port: 1234 }
  } else {

    // const isValid = ajv.compile(schema, result.config);
    const validate = ajv.compile(schema);
    const isValid = validate(result.config);
    if (!isValid) {
      log.error('Invalid configuration was supplied');
      log.error(betterAjvErrors(schema, result.config, validate.errors));
      process.exit(1);
    }

    log.log('Found configuration', JSON.stringify(result.config))
    return result.config
  }
}