interface Props {
  label: string;
}

export function Chip({ label = "Disponible hoy" }: Props) {
  return (
    <span
      style={{
        background: "var(--accent-weak)",
        color: "var(--accent-strong)",
        paddingTop: "var(--sp-2)",
        paddingBottom: "var(--sp-2)",
        paddingLeft: "var(--sp-4)",
        paddingRight: "var(--sp-4)",
        borderRadius: "var(--r-pill)",
        fontSize: "var(--fs-2)",
        fontWeight: "600",
      }}
    >
      {label}
    </span>
  );
}
