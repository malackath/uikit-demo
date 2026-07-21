interface Props {
  value: string;
}

export function Rating({ value = "4.9" }: Props) {
  return (
    <span
      style={{
        color: "var(--warning)",
        fontSize: "var(--fs-3)",
        fontWeight: "700",
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--sp-1)",
      }}
    >
      <i style={{ fontSize: "var(--fs-4)" }} className={"ti ti-star-filled"} />
      {value}
    </span>
  );
}
