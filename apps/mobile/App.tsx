import React from 'react';
import { Providers } from './src/App/Providers';
import { RootNavigator } from './src/navigation/RootNavigator';

function App(): React.JSX.Element {
  return (
    <Providers>
      <RootNavigator />
    </Providers>
  );
}

export default App;
