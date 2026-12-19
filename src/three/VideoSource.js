import { LinearFilter, TextureLoader, VideoTexture } from 'three';
import { getMedia } from '@/lib/media.js';

const ASPECTS = { horizontal: 16 / 9, vertical: 9 / 16 };
const loader = new TextureLoader();

/** A project's silent preview as a texture. Shows the poster until the video can play. */
export class VideoSource {
  constructor({ slug, format }, isStill = false) {
    const { preview, poster } = getMedia(slug);
    this.aspect = ASPECTS[format];
    this.isStill = isStill;
    this.posterTexture = loader.load(poster);
    this.video = Object.assign(document.createElement('video'), {
      src: preview,
      muted: true,
      loop: true,
      playsInline: true,
      preload: 'none',
    });
    this.videoTexture = new VideoTexture(this.video);
    this.videoTexture.minFilter = LinearFilter;
  }

  get texture() {
    const isReady = !this.isStill && this.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA;
    return isReady ? this.videoTexture : this.posterTexture;
  }

  play() {
    if (!this.isStill && this.video.paused) this.video.play().catch(() => {});
  }

  pause() {
    if (!this.video.paused) this.video.pause();
  }

  dispose() {
    this.pause();
    this.video.removeAttribute('src');
    this.video.load();
    this.videoTexture.dispose();
    this.posterTexture.dispose();
  }
}
