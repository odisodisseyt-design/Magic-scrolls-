import { Greeting } from './components/Greeting';

export function App() {
  return (
    <main className="min-h-screen w-full bg-[#FFFBFE] text-[#1C1B1F] dark:bg-[#1C1B1F] dark:text-[#E6E1E5]">
      <Greeting name="Android" />
    </main>
  );
}

export default App;
