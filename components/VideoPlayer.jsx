export default function VideoPlayer({ videoUrl }) {
  return (
    <div className="relative aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
      <iframe
        className="absolute inset-0 w-full h-full"
        src={videoUrl}
        title="Lesson Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}
