interface DivideButtonProps {
  num1: number;
  num2: number;
  onResult: (result: number) => void;
}

const DivideButton = ({ num1, num2, onResult }: DivideButtonProps) => {
  const handleDivide = () => onResult(num1 / num2);

  return (
    <button className="calc-button" onClick={handleDivide}>
      ÷
    </button>
  );
};

export default DivideButton;
