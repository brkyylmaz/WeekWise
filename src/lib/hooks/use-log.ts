export const consolelog = (...args: any[]) => {
  console.log('====================LOG_START====================');
  console.log(...args);
  console.log('====================LOG_END====================');
};

export const consolelogError = (...args: any[]) => {
  console.error('====================LOG_ERROR_START====================');
  console.error(...args);
  console.error('====================LOG_ERROR_END====================');
};
