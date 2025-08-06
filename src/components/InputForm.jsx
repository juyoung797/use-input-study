import useInput from "../hooks/useInput";

const InputForm = () => {
  const name = useInput("");
  const password = useInput("");
  // const { value, onChange, reset } = useInput(""); // useInput 구조분해식
  return (
    <form>
      <div className="flex items-center gap-4">
        InputForm
        <input
          type="text"
          value={name.value}
          onChange={name.onChange}
          placeholder="이름을 입력하세요"
        />
        <button onClick={name.reset}>초기화</button>
        <p>입력된 이름 : {name.value}</p>
      </div>
      <div className="flex items-center gap-4">
        InputForm
        <input
          type="text"
          value={password.value}
          onChange={password.onChange}
          placeholder="패스워드을 입력하세요"
        />
        <button onClick={password.reset}>초기화</button>
        <p>입력된 패스워드 : {password.value}</p>
      </div>
    </form>
  );
};

export default InputForm;
