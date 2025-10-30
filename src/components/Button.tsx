

interface ButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  text,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={
        `inline-flex items-center justify-center rounded px-3 py-1 text-sm
         ${disabled
           ? 'bg-gray-500 text-white opacity-60 cursor-not-allowed'
           : 'bg-blue-600 text-white hover:bg-blue-700'}
         ${className}`
      }
    >
      {text}
    </button>
  );
}