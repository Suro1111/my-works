const input = document.querySelector(".block input");

(function write() {
  const str = "Web Developer Suro Hovhannisyan";
  let cur = 0;
  const writePlaceholder = setInterval(() => {
    input.placeholder = str.slice(0, cur);
    cur++;
    if (input.placeholder == str) {
      clearInterval(writePlaceholder);
      setTimeout(() => {
        const writePlaceholder2 = setInterval(() => {
          input.placeholder = str.substr(0, cur);
          cur--;
          if (input.placeholder == "") {
            clearInterval(writePlaceholder2);
            write();
          }
        }, 1e2);
      }, 1e3);
    }
  }, 1e2);
})();
