import checkIcon from "../icons/check.svg";
import chevronIcon from "../icons/chevron.svg";

export interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownMenuProps {
  value: string;
  options: DropdownOption[];
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (value: string) => void;
  leftIconSrc?: string;
  minWidthClassName?: string;
}

export function DropdownMenu({
  value,
  options,
  isOpen,
  onOpenChange,
  onSelect,
  leftIconSrc,
  minWidthClassName = "min-w-48",
}: DropdownMenuProps) {
  const selectedOption = options.find((option) => option.value === value);
  const buttonLabel = selectedOption?.label ?? options[0]?.label ?? "";

  return (
    <div className={`relative flex-1 lg:flex-initial ${minWidthClassName}`}>
      {leftIconSrc ? (
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 opacity-80"
          src={leftIconSrc}
        />
      ) : null}

      <button
        className={`flex w-full items-center rounded-xl bg-[#F3F3F5] py-3 pr-10 text-sm text-slate-900 ${
          leftIconSrc ? "pl-11" : "pl-4"
        }`}
        onClick={() => onOpenChange(!isOpen)}
        type="button"
      >
        {buttonLabel}
      </button>

      <img
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 opacity-70"
        src={chevronIcon}
      />

      {isOpen ? (
        <div className="absolute z-20 mt-2 max-h-72 w-full overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-md">
          {options.map((option) => (
            <button
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[17px] text-slate-900 hover:bg-[#F3F3F5]"
              key={option.value}
              onClick={() => {
                onSelect(option.value);
                onOpenChange(false);
              }}
              type="button"
            >
              <span>{option.label}</span>
              {value === option.value ? (
                <img
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 opacity-80"
                  src={checkIcon}
                />
              ) : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
