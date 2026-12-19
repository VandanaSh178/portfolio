import { useReducedMotion } from "framer-motion";

const Button = ({
  text = "Explore More",
  className = "",
  id,
  onClick,
  type = "button",
  disabled = false,
}) => {
  const reduceMotion = useReducedMotion();

  const targetId = id?.replace(/^#/, "");

  // Handle navigation to a specific section
  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    if (onClick) {
      onClick(e);
    }

    if (e.defaultPrevented || !targetId) return;

    const target = document.getElementById(targetId);

    if (!target) {
      // Preserve native anchor navigation if the target
      // has not been rendered yet.
      return;
    }

    e.preventDefault();

    target.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });

    window.history.replaceState(
      null,
      "",
      `#${targetId}`
    );
  };

  // Reusable button content
  const content = (
    <span className="cta-button group">
      <span
        className="bg-circle"
        aria-hidden="true"
      />

      <span className="text">
        {text}
      </span>

      <span
        className="arrow-wrapper"
        aria-hidden="true"
      >
        <img
          src="/images/arrow-down.svg"
          alt=""
          className="w-5 h-5"
        />
      </span>
    </span>
  );

  const buttonClasses = `
    ${className}
    cta-wrapper
    inline-flex
    cursor-pointer
    focus-visible:outline-2
    focus-visible:outline-blue-400
    focus-visible:outline-offset-4
    rounded-xl
    ${disabled ? "opacity-50 cursor-not-allowed" : ""}
  `;

  // Navigation CTA
  if (targetId) {
    return (
      <a
        href={disabled ? undefined : `#${targetId}`}
        onClick={handleClick}
        className={buttonClasses}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
      >
        {content}
      </a>
    );
  }

  // Standard action or form submission button
  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled}
      className={buttonClasses}
    >
      {content}
    </button>
  );
};

export default Button;