interface AddButtonProps {
  num1: number;
  num2: number;
  onResult: (result: number) => void;
}

const AddButton = ({ num1, num2, onResult }: AddButtonProps) => {
  const handleAdd = () => onResult(num1 + num2);

  return (
    <button className="calc-button" onClick={handleAdd}>
      +
    </button>
  );
};

export default AddButton;
