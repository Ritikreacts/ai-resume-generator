import React from 'react';
import { Appbar } from 'react-native-paper';

type Props = {
  title: string;
  onBack?: () => void;
};

const AppBar: React.FC<Props> = ({ title, onBack }) => {
  return (
    <Appbar.Header>
      {onBack ? <Appbar.BackAction onPress={onBack} /> : null}
      <Appbar.Content title={title} />
    </Appbar.Header>
  );
};

export default AppBar;


