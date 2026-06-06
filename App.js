import AppNavigator from './src/navigation/AppNavigator';
import { CourseProvider } from './src/context/CourseContext';

export default function App() {
  return (
    <CourseProvider>
      <AppNavigator />
    </CourseProvider>
  );
}