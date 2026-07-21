interface Props {
  text: string;
}

export function Body({ text = "Encontrá el profesional indicado y reservá sin llamadas." }: Props) {
  return (
    <p
      style={{ fontSize: "var(--fs-5)", lineHeight: "1.5", color: "var(--content-2)", margin: "0" }}
    >
      {text}
    </p>
  );
}
