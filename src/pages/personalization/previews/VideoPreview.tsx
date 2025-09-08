export function VideoPreview({ widget }: any) {
    const { settings } = widget;
    // Превращаем обычную ссылку YouTube в embed-ссылку
    const embedUrl = settings.videoUrl.replace("watch?v=", "embed/");

    return (
        <div className="p-1 rounded-lg shadow-2xl bg-white w-[320px]">
            <iframe
                width="100%"
                height="180"
                src={embedUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    );
}