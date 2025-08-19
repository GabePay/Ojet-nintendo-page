"use strict";
define([
  "knockout",
  "ojL10n!./resources/nls/app-carousel-strings",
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
    self.messageText = ko.observable("Hello from app-carousel");
    self.properties = context.properties;
    self.res = componentStrings["app-carousel"];
    // Example for parsing context properties
    // if (context.properties.name) {
    //     parse the context properties here
    // }

    self.cards = ko.observableArray([
      {
        title: "Potion Permit",
        date: "9/22/22",
        price: "$19.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/9d48c0f9b9af46dea325ca46490df62a_1024",
        discount: true,
        porcent: 40,
        isDemo: false,
      },
      {
        title: "My Time at Portia",
        date: "4/16/19",
        price: "$29.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/3e02f426bc2340bcbd14c3652a11a748_1024",
        discount: false,
        isDemo: true,
      },
      {
        title: "Bear and Breakfast",
        date: "9/15/22",
        price: "$19.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/e354c517466b4d2bac7be4cc71b4b91e_1024",
        discount: true,
        porcent: 90,
        isDemo: false,
      },
      {
        title: "Ooblets",
        date: "9/1/22",
        price: "$29.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/4fb655312ece4a68af431e8f3fb31243_1024",
        discount: false,
        isDemo: false,
      },
      {
        title: "Wytchwood",
        date: "12/15/21",
        price: "$19.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/caf973ec07af44a8b5de0116ea6b2e50_1024",
        discount: false,
        isDemo: false,
      },
      {
        title: "Let's Build a Zoo",
        date: "9/29/22",
        price: "$19.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/801ccc3782dd4a0d94236446ebb93f46_1024",
        discount: false,
        isDemo: false,
      },
      {
        title: "Fae Farm",
        date: "9/8/23",
        price: "$44.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/27b602426acb4f77b6071e44ba77ac0f_1024",
        discount: true,
        porcent: 10,
        isDemo: false,
      },
      {
        title: "Moonstone Island",
        date: "6/19/24",
        price: "$19.99",
        category: "Games",
        image:
          "https://assets.nintendo.com/image/fetch/q_auto/f_auto/https://atum-img-lp1.cdn.nintendo.net/i/c/4e92bf91cb944467ac71af42f930ffe8_1024",
        discount: false,
        isDemo: false,
      },
    ]);

    self.getPriceDiscount = function (price, porcent) {
      var priceValue = parseFloat(price.replace("$", ""));
      var discount = priceValue * (porcent / 100);
      return "$" + (priceValue - discount).toFixed(2);
    };

    self.scrollSlider = function (direction) {
      const slider = document.getElementById("cardSlider");
      if (slider) {
        const scrollAmount = 450;
        slider.scrollLeft += direction * scrollAmount;
      }
    };

    self.busyResolve();
  }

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
