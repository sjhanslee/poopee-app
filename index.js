import 'react-native-gesture-handler'; // * For React Native 0.61 or greater, add the library as the first import in your index.js file
import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
