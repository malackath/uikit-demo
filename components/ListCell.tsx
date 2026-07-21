interface Props {
  title: string;
  subtitle: string;
}

export function ListCell({ title = "Electricista", subtitle = "Desde $8.500 · a 1.2 km" }: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--sp-1)",
        paddingTop: "var(--sp-4)",
        paddingBottom: "var(--sp-4)",
      }}
    >
      <span style={{ fontSize: "var(--fs-4)", fontWeight: "700", color: "var(--content)" }}>
        {title}
      </span>
      <span style={{ fontSize: "var(--fs-2)", color: "var(--content-3)" }}>{subtitle}</span>
    </div>
  );
}
