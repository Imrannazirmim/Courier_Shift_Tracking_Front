const Input = ({ label, type = "text", register, name, placeholder, error }) => {
    return (
        <>
            <div className="flex flex-col gap-1">
                <label>{label}</label>
                <input
                    {...register(name)}
                    type={type}
                    placeholder={placeholder}
                    className="py-2 px-6 placeholder:text-sm rounded-xl border border-gray-300"
                />
                {error && <p className="text-red-500 text-sm">{error.message}</p>}
            </div>
        </>
    );
};
export default Input;
