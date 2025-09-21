import { type ChangeEvent, useState } from "react";
import "./index.scss";
import type { IUserData } from "../../interfaces";
import { formInputList } from "../../data";

interface IProps {
  setState: (val: boolean) => void;
  userData: IUserData;
  setUserData: (user: IUserData) => void;
}
const LoginForm = ({ setState, userData, setUserData }: IProps) => {
  const [inputArr, setInputArr] = useState(formInputList);
  // ** Handle
  const onChangeHandle = (e: ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };
  // ** Render
  const renderFormInputList = inputArr.map((input, index) => (
    <div className="container" key={index}>
      <div className="input-wrapper">
        <label htmlFor={input.id}>{input.label}</label>
        <input
          type={input.type}
          id={input.id}
          name={input.name}
          value={userData[input.name]}
          onChange={onChangeHandle}
        />
      </div>
      <button
        onClick={() => {
          const filterd = inputArr.filter(
            (input) => input.name !== formInputList[index]["name"]
          );
          setInputArr(filterd);
        }}
      >
        ❌
      </button>
    </div>
  ));

  return (
    <div>
      <form
        className="login-form"
        style={{ margin: 10 }}
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        {renderFormInputList}
        <button
          onClick={() => {
            setState(true);
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
