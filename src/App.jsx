import InputForm from "./components/InputForm";
import TimeDisplay from "./components/TimeDisplay";

const App = () => {
  return (
    <>
      <div className="min-h-screen flex justify-center items-center">
        <TimeDisplay />
        <InputForm />
      </div>
    </>
  );
};

export default App;