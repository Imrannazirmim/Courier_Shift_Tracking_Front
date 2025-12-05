const Select = ({ children, label, name, register, error }) => {
  return (
    <>
      <div className="flex flex-col gap-1">
        <label>{label}</label>
        <select
          {...register(name)}
          className="py-2 px-6 rounded-xl border border-gray-300"
        >
          {children}
        </select>
        {error && <p className="text-red-500 text-sm">{error.message}</p>}
      </div>
    </>
  );
};
export default Select;
