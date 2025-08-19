define([
  "../accUtils",
  "knockout",
  "../jet-composites/app-ligthbox/loader",
  "app-table/loader",
  "app-carousel/loader",
  "app-banner/loader",
], function (accUtils, ko) {
  function NintendoViewModel() {
    const self = this;

    self.isTruncate = ko.observable(true);

    self.changeTruncateText = function (data, event) {
      event.preventDefault();
      self.isTruncate(!self.isTruncate());

      const description = document.querySelector(".txt-description");

      if (self.isTruncate()) {
        description.classList.add("txt-truncate");
      } else {
        description.classList.remove("txt-truncate");
      }
    };

    this.connected = () => {
      accUtils.announce("Nintendo page loaded.", "assertive");
      document.title = "Nintendo Page";

      let element = document.querySelector(".txt-description");
    };

    this.disconnected = () => {
      // Implement if needed
    };

    /**
     * Optional ViewModel method invoked after transition to the new View is complete.
     * That includes any possible animation between the old and the new View.
     */
    this.transitionCompleted = () => {
      // Implement if needed
    };
  }

  /*
   * Returns an instance of the ViewModel providing one instance of the ViewModel. If needed,
   * return a constructor for the ViewModel so that the ViewModel is constructed
   * each time the view is displayed.
   */
  return NintendoViewModel;
});
