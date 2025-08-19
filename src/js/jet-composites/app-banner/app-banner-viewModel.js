"use strict";
define([
  "knockout",
  "ojL10n!./resources/nls/app-banner-strings",
  "ojs/ojcontext",
  "ojs/ojknockout",
], function (ko, componentStrings, Context) {
  function ExampleComponentModel(context) {
    var self = this;

    //At the start of your viewModel constructor
    var busyContext = Context.getContext(context.element).getBusyContext();
    var options = { description: "Web Component Startup - Waiting for data" };
    self.busyResolve = busyContext.addBusyState(options);

    self.composite = context.element;

    //Example observable
    self.messageText = ko.observable("Hello from app-banner");
    self.properties = context.properties;
    self.res = componentStrings["app-banner"];
    // Example for parsing context properties
    // if (context.properties.name) {
    //     parse the context properties here
    // }

    //Once all startup and async activities have finished, relocate if there are any async activities
    self.busyResolve();
  }

  ExampleComponentModel.prototype.connected = function () {
    let self = this;

    // Asegúrate de que el DOM esté cargado
    self.banner = self.composite.querySelector("#banner");

    // Escuchar el evento de scroll
    window.addEventListener("scroll", function () {
      let scrollTop = window.scrollY || document.documentElement.scrollTop;

      if (window.innerWidth < 768) {
        self.banner.classList.add("d-none");
        return;
      }

      if (scrollTop > 370) {
        self.banner.classList.add("d-block", "slide-in-down");
        self.banner.classList.remove(
          "d-none",
          "slide-out-down",
          "slide-out-up"
        );
      } else {
        if (!self.banner.classList.contains("d-none")) {
          self.banner.classList.add("slide-out-up");
          setTimeout(() => {
            self.banner.classList.remove("d-block", "slide-in-down");
            self.banner.classList.add("d-none");
          }, 500);
        }
      }
    });
  };

  //Lifecycle methods - uncomment and implement if necessary
  //ExampleComponentModel.prototype.activated = function(context){
  //};

  //ExampleComponentModel.prototype.connected = function(context){
  //};

  //ExampleComponentModel.prototype.bindingsApplied = function(context){
  //};

  //ExampleComponentModel.prototype.disconnected = function(context){
  //};

  //ExampleComponentModel.prototype.propertyChanged = function(context){
  //};

  return ExampleComponentModel;
});
