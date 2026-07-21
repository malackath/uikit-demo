interface Props {
  text: string;
}

export function Subheading({ text = "Cómo funciona" }: Props) {
  return (
    <h2
      style={{
        fontSize: "var(--fs-7)",
        fontWeight: "700",
        letterSpacing: "-0.01em",
        color: "var(--content)",
        margin: "0",
      }}
    >
      {text}
    </h2>
  );
}
