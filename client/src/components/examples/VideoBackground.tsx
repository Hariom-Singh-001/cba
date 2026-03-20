import VideoBackground from '../VideoBackground';

export default function VideoBackgroundExample() {
  return (
    <div className="relative h-screen">
      <VideoBackground />
      <div className="relative z-20 flex items-center justify-center h-full">
        <p className="text-white text-2xl">Content over video</p>
      </div>
    </div>
  );
}
