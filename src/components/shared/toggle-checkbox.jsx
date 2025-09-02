import PropTypes from "prop-types";

const ToggleCheckbox = ({ checked, onChange }) => {
  return (
    <div
      onClick={onChange}
      className={`relative w-[28px] h-[17px] p-[2px] rounded-full cursor-pointer transition-colors 
        ${checked ? "bg-[#5B65F9] border-[#5B65F9]" : "bg-white border-[#09114252]"} border-[1px]`}
    >
      <div
        className={`absolute top-0 bottom-[0.5px] m-auto w-[11px] h-[11px] rounded-full transition-transform 
          ${checked ? "bg-white translate-x-[11px]" : "bg-[#09114252] translate-x-0"}`}
      />
    </div>
  );
};

ToggleCheckbox.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default ToggleCheckbox;
