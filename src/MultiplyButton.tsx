interface MultiplyButtonProps {
  num1: number;
  num2: number;
  onResult: (result: number) => void;
}

const MultiplyButton = ({ num1, num2, onResult }: MultiplyButtonProps) => {
  const handleMultiply = () => onResult(num1 * num2);

  return (
    <button className="calc-button" onClick={handleMultiply}>
      ×
    </button>
  );
};

export default MultiplyButton;
