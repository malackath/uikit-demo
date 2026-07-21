interface Props {
  text: string;
}

export function Caption({ text = "Actualizado hoy" }: Props) {
  return <span style={{ fontSize: "var(--fs-2)", color: "var(--content-3)" }}>{text}</span>;
}
