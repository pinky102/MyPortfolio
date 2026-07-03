type ButtonProps = {
  text: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline";
};

export default function Button({
  text,
  onClick,
  href,
  variant = "primary",
}: ButtonProps) {
  const baseStyle =
    "px-6 py-3 rounded-lg font-semibold transition duration-300";

  const primaryStyle =
    "bg-sky-400 text-slate-900 hover:bg-sky-300";

  const outlineStyle =
    "border border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-slate-900";

  const buttonClass = `${baseStyle} ${
    variant === "primary" ? primaryStyle : outlineStyle
  }`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass}
      >
        {text}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClass}>
      {text}
    </button>
  );
}