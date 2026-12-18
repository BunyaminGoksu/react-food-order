export default function Button({
  children,
  textOnly,
  className = "",
  ...props
}) {
  const cssClasses = `${textOnly ? "text-button" : "button"} ${className}`.trim();

  return (
    <button className={cssClasses} {...props}>
      {children}
    </button>
  );
}
