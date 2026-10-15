import { ytEmbed } from '../../utils/helpers.js'

export default function VideoPlayer({ videoId, title }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
      <iframe
        className="size-full"
        src={ytEmbed(videoId)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
