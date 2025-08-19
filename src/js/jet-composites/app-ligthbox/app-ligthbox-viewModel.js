"use strict";
define([
  "knockout",
  "ojL10n!./resources/nls/app-ligthbox-strings",
  "ojs/ojcontext",
  "ojs/ojknockout",
], function (ko, componentStrings, Context) {
  function ExampleComponentModel(context) {
    var self = this;

    var busyContext = Context.getContext(context.element).getBusyContext();
    var options = { description: "Web Component Startup - Waiting for data" };
    self.busyResolve = busyContext.addBusyState(options);

    self.composite = context.element;

    // Observables
    self.currentSlideIndex = ko.observable(0);
    self.slides = ko.observableArray([
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000001801/7aa9c6cf5e7d4cecf481f18b1d7a9d79e7aab85045b22203effb2dda409bc5b7",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000001801/7aa9c6cf5e7d4cecf481f18b1d7a9d79e7aab85045b22203effb2dda409bc5b7",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000001801/7aa9c6cf5e7d4cecf481f18b1d7a9d79e7aab85045b22203effb2dda409bc5b7",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/ncom/software/switch/70010000001801/7aa9c6cf5e7d4cecf481f18b1d7a9d79e7aab85045b22203effb2dda409bc5b7",
        videoUrl:
          "https://videos.pexels.com/video-files/5118032/5118032-hd_1920_1080_24fps.mp4",
        description: "video intro",
        type: "video",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/6016d2f6d874ad4a1063a28181597427f6fe9ee207ce3c8351c10dda377b3bb4",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/6016d2f6d874ad4a1063a28181597427f6fe9ee207ce3c8351c10dda377b3bb4",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/dcd6f1feda032d04e7220e97e24d93d1f9c963285c88bd8e81e06a20d193054c",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/dcd6f1feda032d04e7220e97e24d93d1f9c963285c88bd8e81e06a20d193054c",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/767ac7ae1903bc92ab31b2e131d422c0f8dc9912fd52ce51afc984b6b6974e83",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/767ac7ae1903bc92ab31b2e131d422c0f8dc9912fd52ce51afc984b6b6974e83",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/d76a54c456854df9c9a5059eac394d744aa73fe1d7f391cf79b8a4b73bd7298b",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/d76a54c456854df9c9a5059eac394d744aa73fe1d7f391cf79b8a4b73bd7298b",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/9c33645aee20fb323e579cd75036df000f2322de1be04662c989d42047ffbfdb",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/9c33645aee20fb323e579cd75036df000f2322de1be04662c989d42047ffbfdb",
        description: "imagen 1",
        type: "img",
      },
      {
        imgThumb:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/a14b2ba7d7d59e9ab25a74871d4d41f83527cba7485cd024bbc518c1433932c0",
        imgWide:
          "https://assets.nintendo.com/image/upload/ar_16:9,b_auto:border,c_lpad/b_white/f_auto/q_auto/dpr_1.5/c_scale,w_700/ncom/software/switch/70010000001801/a14b2ba7d7d59e9ab25a74871d4d41f83527cba7485cd024bbc518c1433932c0",
        description: "imagen 1",
        type: "img",
      },
    ]);

    self.messageText = ko.observable("Hello from app-ligthbox");
    self.properties = context.properties;
    self.res = componentStrings["app-ligthbox"];

    self.busyResolve();
  }

  // Poner funciones en prototype

  ExampleComponentModel.prototype.connected = function (context) {};

  ExampleComponentModel.prototype.plusSlides = function (n) {
    const currentIndex = this.currentSlideIndex();
    const total = this.slides().length;
    let newIndex = currentIndex + n;
    if (newIndex >= total) newIndex = 0;
    if (newIndex < 0) newIndex = total - 1;
    this.currentSlideIndex(newIndex);
  };

  ExampleComponentModel.prototype.currentSlide = function (index) {
    this.currentSlideIndex(index);
  };

  ExampleComponentModel.prototype.scrollThumbnails = function (direction) {
    const container = document.getElementById("thumbnailContainer");
    if (!container) return;
    const scrollAmount = 250;
    container.scrollLeft +=
      direction === "right" ? scrollAmount : -scrollAmount;
  };

  return ExampleComponentModel;
});
