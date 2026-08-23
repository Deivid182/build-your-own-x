import chalk from "chalk";

/**
 * Starts the application with the provided configuration.
 * @param {Object} config - The configuration object from package.json
 * @param {number} config.port - The port number to start the application on
 * @returns {void}
 */

export function start(config) {
  console.log(chalk.cyan("Starting the application..."));
  console.log(chalk.gray(`Using configuration: ${JSON.stringify(config)}`));
}