/* ==========================================================================
   MyVideoPlayer — thumbnail gallery controls the hero player.

   Each thumbnail button carries its own paths in data- attributes:
     data-video  -> the .mp4 to load
     data-poster -> the still frame to show before playback
   Clicking one swaps those into the hero <video> and starts it playing.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var heroVideo = document.getElementById('hero-video');
  var thumbs = document.querySelectorAll('.thumb');

  // If the markup ever changes, fail quietly rather than throwing.
  if (!heroVideo || thumbs.length === 0) {
    return;
  }

  function selectVideo(button) {
    var videoPath = button.dataset.video;
    var posterPath = button.dataset.poster;

    // Already playing this one? Just make sure it is running.
    if (heroVideo.getAttribute('src') === videoPath) {
      heroVideo.play().catch(function () {});
      return;
    }

    // Wait until the new file actually has data before playing. Calling play()
    // immediately after changing src is a race: the browser is still tearing
    // down the old video and will cancel the play request.
    heroVideo.addEventListener('canplay', function startPlayback() {
      // play() returns a promise; browsers reject it when playback is blocked
      // (for example, an autoplay policy). The catch keeps that from surfacing
      // as an uncaught error.
      heroVideo.play().catch(function () {});
    }, { once: true });

    heroVideo.setAttribute('poster', posterPath);
    heroVideo.setAttribute('src', videoPath);

    // Move the "currently playing" highlight to the clicked thumbnail.
    thumbs.forEach(function (thumb) {
      var isActive = thumb === button;
      thumb.classList.toggle('is-active', isActive);
      thumb.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      selectVideo(thumb);
    });
  });
});
