export default function VideoPlayer({ src, poster }) {
  return (
    <video
      src={src}
      poster={poster}
      controls
      style={{
        width: "100%",
        height: "260px",
        borderRadius: "14px",
        background: "linear-gradient(#3a3a3a, #111)",
        overflow: "hidden",
        objectFit: "cover",
      }}
    />
  );
}
