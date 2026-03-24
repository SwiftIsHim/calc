interface SubtractButtonProps {
  num1: number;
  num2: number;
  onResult: (result: number) => void;
}

const SubtractButton = ({ num1, num2, onResult }: SubtractButtonProps) => {
  const handleSubtract = () => onResult(num1 - num2);

  return (
    <button className="calc-button" onClick={handleSubtract}>
      −
    </button>
  );
};

export default SubtractButton;
