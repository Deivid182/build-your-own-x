import chalk from "chalk";

/**
 * @typedef {Object} Logger
 * @property {function(...any): void} log - Logs a message with the logger's name in blue
 * @property {function(...any): void} info - Logs an informational message with the logger's name in green
 * @property {function(...any): void} warn - Logs a warning message with the logger's name in yellow
 * @property {function(...any): void} error - Logs an error message with the logger's name in red
 * @property {function(...any): void} debug - Logs a debug message with the logger's name in gray
 */

/**
 * Creates a logger function that prefixes log messages with the provided name.
 * @param {string} name - The name to prefix log messages with
 * @returns {Logger} A logger object with log, info, warn, and error methods
 */

export function logger(name) {
  return {
    log: (...args) => console.log(chalk.blue(`[${name}]`), ...args),
    info: (...args) => console.info(chalk.green(`[${name}]`), ...args),
    warn: (...args) => console.warn(chalk.yellow(`[${name}]`), ...args),
    error: (...args) => console.error(chalk.red(`[${name}]`), ...args),
    debug: (...args) => console.debug(chalk.gray(`[${name}]`), ...args)
  }
}