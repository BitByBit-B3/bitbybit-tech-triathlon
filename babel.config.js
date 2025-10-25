module.exports = function (api) {
  api.cache(true);

  const isTest = process.env.NODE_ENV === 'test';

  return {
    presets: ['module:@react-native/babel-preset'],
    plugins: isTest ? [] : [],
  };
};
