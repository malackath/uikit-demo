interface Props {
  label: string;
  variant: string;
}

export function Button({ label = "Reservar", variant = "primary" }: Props) {
  return (
    <button
      style={{
        background: "var(--accent)",
        color: "var(--accent-on)",
        paddingTop: "var(--pad-y)",
        paddingBottom: "var(--pad-y)",
        paddingLeft: "var(--sp-6)",
        paddingRight: "var(--sp-6)",
        borderRadius: "var(--r)",
        fontSize: "var(--fs-4)",
        fontWeight: "700",
        border: "0",
        boxShadow: "var(--e1)",
      }}
    >
      {label}
    </button>
  );
}
