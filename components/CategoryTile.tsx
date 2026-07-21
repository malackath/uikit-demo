interface Props {
  label: string;
  icon: string;
}

export function CategoryTile({ label = "Plomería", icon = "ti ti-droplet" }: Props) {
  return (
    <div
      style={{
        background: "var(--surface)",
        boxShadow: "var(--e1)",
        borderRadius: "var(--r-lg)",
        paddingTop: "var(--sp-6)",
        paddingBottom: "var(--sp-6)",
        paddingLeft: "var(--sp-5)",
        paddingRight: "var(--sp-5)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--sp-4)",
      }}
    >
      <i style={{ color: "var(--accent)", fontSize: "var(--fs-8)" }} className={icon} />
      <span style={{ fontSize: "var(--fs-3)", fontWeight: "600", color: "var(--content)" }}>
        {label}
      </span>
    </div>
  );
}
