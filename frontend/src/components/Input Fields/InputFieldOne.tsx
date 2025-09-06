interface propType {
  type: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
const InputFieldOne = ({ type, name, placeholder, value, onChange }: propType) => {
  return (
    <div className="w-full flex flex-col space-y-2">
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-1/2 px-4 py-2 rounded-xl border border-gray-300 
                   focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 
                   outline-none shadow-sm transition"
      />
    </div>
  );
};

export default InputFieldOne;
