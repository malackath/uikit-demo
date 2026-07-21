interface Props {
  label: string;
}

export function Badge({ label = "Top PRO" }: Props) {
  return (
    <span
      style={{
        background: "var(--sec)",
        color: "var(--sec-on)",
        paddingTop: "var(--sp-1)",
        paddingBottom: "var(--sp-1)",
        paddingLeft: "var(--sp-3)",
        paddingRight: "var(--sp-3)",
        borderRadius: "var(--r-pill)",
        fontSize: "var(--fs-1)",
        fontWeight: "700",
        letterSpacing: "0.04em",
        textTransform: "uppercase",
      }}
    >
      {label}
    </span>
  );
}
