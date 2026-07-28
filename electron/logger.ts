// // utils/logger.js
// // const electronLog = require('electron-log');
// // const { app } = require('electron');
// // const path = require('path');

// import electronLog from 'electron-log';
// import { app } from 'electron';
// import { join } from 'node:path';
 
// // 创建主日志实例
// const logger = electronLog.create('main');
 
// // 配置日志文件路径
// const logPath = join(app.getPath('userData'), 'logs');
// console.log(logPath);
// logger.transports.file.resolvePathFn = () => join(logPath, 'app.log');
 
// // 自定义日志格式
// logger.transports.file.format = '[{y}-{m}-{d} {h}:{i}:{s}.{ms}] [{scope}] [{level}] {text}';
 
// // 配置日志轮转
// logger.transports.file.maxSize = 10 * 1024 * 1024; // 10MB
// logger.transports.file.maxFiles = 7; // 保留7天日志
 
// // 创建模块日志作用域
// type ModuleName = 'main' | 'renderer' | 'security' | 'network' | 'database' | 'ui';

// const createModuleLogger = (moduleName: ModuleName = 'main') => {
//   const moduleLog = logger.scope(moduleName);
  
//   // 根据模块设置默认级别
//   const moduleLevels: Record<ModuleName, string> = {
//     security: 'info',
//     network: 'verbose',
//     database: 'debug',
//     ui: 'info',
//     main: 'info',
//     renderer: 'warn'
//   };
  
//   // 设置文件日志级别
//   moduleLog.transports.file.level = moduleLevels[moduleName] || 'info';
  
//   // 开发环境下控制台输出所有日志
//   if (process.env.NODE_ENV === 'development') {
//     moduleLog.transports.console.level = 'silly';
//   } else {
//     moduleLog.transports.console.level = 'warn';
//   }
  
//   return moduleLog;
// };

// const security = createModuleLogger('security');
// export { logger, security};
 
// // 导出公共API
// // exports = {
// //   // 主日志实例
// //   logger,
  
// //   // // 模块日志
// //   // security: createModuleLogger('security'),
// //   // network: createModuleLogger('network'),
// //   // database: createModuleLogger('database'),
// //   // ui: createModuleLogger('ui'),
// //   // main: createModuleLogger('main'),
// //   // renderer: createModuleLogger('renderer'),
  
// //   // 工具方法：创建自定义作用域
// //   // createScope: (scopeName: string) => logger.scope(scopeName)
// // };


// logger.js (main process)
// const log = require('electron-log');
// const path = require('path');
// const { app } = require('electron');

import log from 'electron-log';
import { app } from 'electron';
import { join } from 'node:path';

function initLogger() {
  // levels
  log.transports.console.level = 'debug';
  log.transports.file.level = 'info';

  // put logs under userData/logs/
  const logsDir = join(app.getPath('userData'), 'logs');
  log.transports.file.resolvePath = () => join(logsDir, `${app.name || 'app'}-main.log`);

  // format: 2025-10-21 15:00:00 [main] message
  log.transports.file.format = '[{y}-{m}-{d} {h}:{i}:{s}] [{processType}] {text}';
  log.transports.console.format = '[{h}:{i}:{s}] [{processType}] {text}';

  return log;
}

export default initLogger;
