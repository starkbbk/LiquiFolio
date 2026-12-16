// Both the scroll sequence and the About loop use the same small, seekable
// file. Keep one in-memory URL for the lifetime of this document.
let clip
export function loadFilm(video) {
  if (video.dataset.pending || video.src) return
  video.dataset.pending = 'true'
  clip ??= fetch('/studio-loop.mp4')
    .then(res => {
      if (!res.ok) throw new Error('Video unavailable')
      return res.blob()
    })
    .then(bytes => URL.createObjectURL(bytes))
    .catch(() => '/studio-loop.mp4')
  clip.then(src => {
    if (!video.isConnected) return
    video.preload = 'auto'
    video.src = src
    video.load()
  })
}
