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

  // play() must be called synchronously while the browser still considers us
  // inside the click that triggered it. Safari treats a play() deferred to a
  // later event (canplay, loadeddata, a timer) as programmatic rather than
  // user-initiated and rejects it — and with preload="metadata" it also stops
  // buffering after the metadata, so waiting for canplay first deadlocks:
  // Safari waits for play() to buffer, the page waits for buffering to play().
  function startPlayback() {
    var attempt = heroVideo.play();

    // Older browsers return undefined instead of a promise.
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(function (error) {
        // Never swallow this silently — a blocked play is exactly the failure
        // that looks like "the video just stalls" with nothing in the console.
        console.warn('MyVideoPlayer: playback was blocked —', error.name, error.message);
      });
    }
  }

  function selectVideo(button) {
    var videoPath = button.dataset.video;
    var posterPath = button.dataset.poster;

    // Already playing this one? Just make sure it is running.
    if (heroVideo.getAttribute('src') === videoPath) {
      startPlayback();
      return;
    }

    heroVideo.setAttribute('poster', posterPath);
    heroVideo.style.backgroundImage = 'url("' + posterPath + '")';
    heroVideo.setAttribute('src', videoPath);

    // Do NOT call load() here. Setting src already starts the media load
    // algorithm; calling load() as well runs it twice, and the second pass
    // cancels the play request queued by the first.
    startPlayback();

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
