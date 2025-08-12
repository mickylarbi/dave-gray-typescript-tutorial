import { useState, type ReactNode } from "react";
import Counter from "./components/Counter";
import Heading from "./components/Heading";
import { Section } from "./components/Section";
import List from "./components/List";

function App() {
  const [count, setCount] = useState<number>(1);

  return (
    <>
      <Heading title={"Hello"} />
      <Section title="Different title">This is my section</Section>
      <Counter setCount={setCount}>Count is {count} </Counter>
      <List
        items={["☕ Coffee", "🌮 Tacos", "💻 Code"]}
        render={function (item: string): ReactNode {
          return <span className="bold gold">{item}</span>;
        }}
      />
    </>
  );
}

export default App;
