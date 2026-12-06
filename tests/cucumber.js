module.exports = {
  default: {
    timeout: 100000, // 30 seconds
    paths: ['features/**/*.feature'],
    require: ['features/Stepdefinitation/**/*.js']
  }
};