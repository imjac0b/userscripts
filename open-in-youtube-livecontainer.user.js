// ==UserScript==
// @name         Open YouTube LiveContainer
// @version      1.0.0
// @author       imjac0b
// @match        *://*.youtube.com/*
// @match        *://*.youtu.be/*
// @downloadURL  https://github.com/imjac0b/userscripts/raw/refs/heads/main/open-in-youtube-livecontainer.user.js
// @updateURL    https://github.com/imjac0b/userscripts/raw/refs/heads/main/open-in-youtube-livecontainer.user.js
// @homepage     https://github.com/imjac0b/userscripts/edit/main/open-in-youtube-livecontainer.user.js
// ==/UserScript==

function openInYouTube() {
  const youtubeUrl = convertToLiveContainerUrl(
    convertToYouTubeUrl(window.location.href)
  );
  if (youtubeUrl) {
    window.location.href = youtubeUrl;
  }
}

function convertToYouTubeUrl(urlString) {
  const url = new URL(urlString);
  const locationArr = url.pathname.split("/").reverse();

  if (locationArr.includes("watch")) {
    return `youtube://watch${url.search}`;
  } else if (locationArr.includes("live")) {
    return `youtube://live/${locationArr[0]}`;
  } else if (locationArr.includes("shorts")) {
    return `youtube://shorts/${locationArr[0]}`;
  } else if (locationArr.includes("clip")) {
    return `youtube://clip/${locationArr[0]}`;
  } else if (locationArr.includes("channel")) {
    return `youtube://channel/${locationArr[0]}`;
  } else if (locationArr[0] && !locationArr[1]) {
    return `youtube://${locationArr[0]}`;
  }

  return null;
}

function convertToLiveContainerUrl(urlString) {
  return `livecontainer://open-web-page?url=${btoa(urlString)}`;
}

openInYouTube();
