export default function VideoBackground() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto transform -translate-x-1/2 -translate-y-1/2 object-cover"
      >
        <source src="https://cdn.coverr.co/videos/coverr-doctors-in-hospital-7596/1080p.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
