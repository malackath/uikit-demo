interface Props {
  text: string;
}

export function Heading({ text = "Profesionales cerca, en minutos" }: Props) {
  return (
    <h1
      style={{
        fontSize: "var(--fs-8)",
        fontWeight: "800",
        letterSpacing: "-0.02em",
        color: "var(--content)",
        margin: "0",
      }}
    >
      {text}
    </h1>
  );
}
