"use strict";
define([
  "knockout",
  "ojL10n!./resources/nls/app-navbar-strings",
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
    self.messageText = ko.observable("Hello from app-navbar");
    self.properties = context.properties;
    self.res = componentStrings["app-navbar"];
    // Example for parsing context properties
    // if (context.properties.name) {
    //     parse the context properties here
    // }

    self.scrollSlider = function (direction) {
      const slider = document.getElementById("cardSlider");
      if (slider) {
        const scrollAmount = 450;
        slider.scrollLeft += direction * scrollAmount;
      }
    };

    //Once all startup and async activities have finished, relocate if there are any async activities
    self.busyResolve();
  }

  //Lifecycle methods - uncomment and implement if necessary
  //ExampleComponentModel.prototype.activated = function(context){
  //};

  ExampleComponentModel.prototype.connected = function (context) {
    const exploreBtn = document.getElementById("exploreDropdown");
    const exploreDropMenu = document.getElementById("exploreDropdownMenu");

    const shopBtn = document.getElementById("shopBtn");
    const shopDropMenu = document.getElementById("shopDropMenu");

    const supportBtn = document.getElementById("supportBtn");
    const supportDropMenu = document.getElementById("supportDropMenu");

    const modal = document.getElementById("rightSidebarModal");
    const backdrop = document.getElementById("customBackdrop");

    modal.addEventListener("show.bs.modal", () => {
      backdrop.style.display = "block";
    });

    modal.addEventListener("hide.bs.modal", () => {
      backdrop.style.display = "none";
    });

    backdrop.addEventListener("click", () => {
      const modalInstance = bootstrap.Modal.getInstance(modal);

      console.log(modalInstance);
    });

    exploreBtn.addEventListener("click", mostrarDropMenu);
    shopBtn.addEventListener("click", mostrarDropMenu);
    supportBtn.addEventListener("click", mostrarDropMenu);

    function mostrarDropMenu(e) {
      const id = e.currentTarget.id;

      const dropdownMap = {
        exploreDropdown: exploreDropMenu,
        shopBtn: shopDropMenu,
        supportBtn: supportDropMenu,
      };

      const currentMenu = dropdownMap[id];

      if (!currentMenu) return;

      const isVisible = currentMenu.classList.contains("d-block");

      limpiarDropMenu();

      if (!isVisible) {
        currentMenu.classList.remove("d-none");
        currentMenu.classList.add("d-block");
      }
    }

    function limpiarDropMenu() {
      exploreDropMenu.classList.add("d-none");
      shopDropMenu.classList.add("d-none");
      supportDropMenu.classList.add("d-none");

      exploreDropMenu.classList.remove("d-block");
      shopDropMenu.classList.remove("d-block");
      supportDropMenu.classList.remove("d-block");
    }

    function abrirModal() {
      const modal = new bootstrap.Modal(document.getElementById("miModal"));
      modal.show();
    }
  };

  //ExampleComponentModel.prototype.bindingsApplied = function(context){
  //};

  //ExampleComponentModel.prototype.disconnected = function(context){
  //};

  //ExampleComponentModel.prototype.propertyChanged = function(context){
  //};

  return ExampleComponentModel;
});
