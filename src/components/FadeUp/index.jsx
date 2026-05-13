import useInView from "../../hooks/useInView";

function FadeUp({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`fade-up${inView ? " visible" : ""}${delay ? ` delay-${delay}` : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export default FadeUp;
