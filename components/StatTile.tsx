interface Props {
  value: string;
  label: string;
}

export function StatTile({ value = "4.9", label = "Calificación" }: Props) {
  return (
    <div
      style={{
        background: "var(--surface)",
        boxShadow: "var(--e1)",
        borderRadius: "var(--r-lg)",
        paddingTop: "var(--sp-5)",
        paddingBottom: "var(--sp-5)",
        paddingLeft: "var(--sp-6)",
        paddingRight: "var(--sp-6)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--sp-2)",
      }}
    >
      <span style={{ fontSize: "var(--fs-8)", fontWeight: "800", color: "var(--content)" }}>
        {value}
      </span>
      <span style={{ fontSize: "var(--fs-2)", color: "var(--content-3)" }}>{label}</span>
    </div>
  );
}
