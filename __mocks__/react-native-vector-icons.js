import React from 'react';
import { Text } from 'react-native';

export default ({ name, ...props }) => <Text {...props}>{name}</Text>;
