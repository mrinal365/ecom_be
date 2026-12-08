// External packages
import winston from 'winston';

// Internal configs
import env from './env.js';

const logger = winston.createLogger({
  level: env.logLevel,
  defaultMeta: { service: env.serviceName },
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ level, message, timestamp, service }) => {
      return `[${timestamp}] [${level}] [${service}]: ${message}`;
    }),
  ),
  transports: [new winston.transports.Console()],
});

export default logger;
