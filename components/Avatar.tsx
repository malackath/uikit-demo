interface Props {
  src: string;
  alt: string;
}

export function Avatar({ src = "", alt = "Foto de perfil" }: Props) {
  return (
    <img
      style={{
        width: "var(--ctrl-h)",
        height: "var(--ctrl-h)",
        borderRadius: "var(--r)",
        objectFit: "cover",
        background: "var(--surface-2)",
      }}
      src={src}
      alt={alt}
    />
  );
}
