import React from 'react';
import { View,Text,Image } from 'react-native';
import { styles } from './LogoStyle';

const LOGO_IMG = require('../../../assets/senha.png');

export function logo() {
  return (
    <View style={styles.container}>

    <Text>Gerador de Senha</Text>
    <Image source ={LOGO_IMG} />

    </View>
  );
}