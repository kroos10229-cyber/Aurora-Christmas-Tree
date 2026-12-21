// Keep personal content in memory, never in URLs or persistent storage.
function renderGreeting() {
  const name = greeting.value.trim(),
    line = document.createElement("small");
  line.textContent = blessing.value.trim() || wishes[theme];
  titleText.replaceChildren();
  if (name) {
    const heading = document.createElement("strong");
    heading.textContent = name;
    titleText.append(heading);
  } else titleText.append("Merry ", document.createElement("br"), "Christmas");
  titleText.append(line);
  fitCard();
}
function listPhotos() {
  gallery.replaceChildren();
  photoCount.textContent = "照片  " + photos.length + " / 16";
  more.disabled = photos.length >= 16 || upload.disabled;
  for (const photo of photos) {
    const b = document.createElement("button"),
      im = new Image(),
      x = document.createElement("span");
    b.type = "button";
    b.setAttribute("aria-label", "移除照片 " + (photos.indexOf(photo) + 1));
    im.src = photo.img.toDataURL("image/jpeg", 0.7);
    x.textContent = "×";
    b.append(im, x);
    b.onclick = () => {
      photos.splice(photos.indexOf(photo), 1);
      set(false);
      listPhotos();
    };
    gallery.append(b);
  }
}
function customize() {
  finishIntro();
  set(false);
  listPhotos();
  blessing.placeholder = wishes[theme];
  personal.showModal();
  greeting.focus();
}
editText.onclick = titleText.onclick = customize;
greeting.oninput = blessing.oninput = renderGreeting;
defaults.onclick = () => {
  greeting.value = blessing.value = "";
  renderGreeting();
};
more.onclick = () => files.click();
previewTree.onclick = () => {
  personal.close();
  beginIntro();
  song.currentTime = 0;
  if (wantsMusic) playSong();
};
personal.onclose = () => {
  renderGreeting();
  editText.blur();
};
let localSong;
changeSong.onclick = () => track.click();
track.onchange = () => {
  const f = track.files[0];
  if (!f) return;
  if (localSong) URL.revokeObjectURL(localSong);
  localSong = URL.createObjectURL(f);
  song.src = localSong;
  songName.textContent = f.name;
  music.title = "播放或暂停音乐";
  track.value = "";
  playSong();
};
song.onerror = () => {
  if (localSong) {
    songName.textContent = "无法播放，请改用 MP3";
    URL.revokeObjectURL(localSong);
    localSong = null;
    song.src = song.defaultSrc;
  }
};
song.defaultSrc = song.src;
window.addEventListener("pagehide", () => {
  if (stream) stopCam();
});
