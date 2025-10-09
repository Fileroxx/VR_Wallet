const Reanimated = require('react-native-reanimated/mock');

Reanimated.default.call = () => {};
Reanimated.configureProps = () => {};

module.exports = Reanimated;