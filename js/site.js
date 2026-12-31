/*
  Greeks in Delaware Valley — shared header and footer.
  The menu lives here once, so a new page or menu item is added in one place.
  Each page has <body data-page="..."> so its menu item is highlighted.
*/
(function () {
  var MENU = [
    { page: "home", href: "index.html", label: "Home" },
    { page: "churches", href: "churches.html", label: "Churches" },
    { page: "clubs", href: "clubs.html", label: "Clubs" },
    { page: "schools", href: "schools.html", label: "Schools" },
    { page: "professionals", href: "professionals.html", label: "Professionals", sub: [
      { page: "medical", href: "medical.html", label: "Medical", el: "Υγεία" },
      { page: "law", href: "law.html", label: "Law", el: "Νομικοί" },
      { page: "accountants", href: "accountants.html", label: "Accountants", el: "Λογιστές" },
      { page: "technicians", href: "technicians.html", label: "Technicians", el: "Τεχνίτες" },
      { page: "real-estate", href: "real-estate.html", label: "Real Estate", el: "Μεσίτες" },
      { page: "restaurants", href: "restaurants.html", label: "Restaurants", el: "Εστιατόρια" },
      { page: "others", href: "others.html", label: "Others", el: "Άλλοι" }
    ] },
    { page: "newsletter", href: "newsletter.html", label: "Newsletter" },
    { page: "more", label: "More...", sub: [
      { page: "calendar", href: "calendar.html", label: "Calendar", el: "Ημερολόγιο" },
      { page: "kids", href: "kids.html", label: "Kids", el: "Παιδιά" },
      { page: "about", href: "about.html", label: "About", el: "Σχετικά" },
      { page: "contact", href: "contact.html", label: "Contact", el: "Επικοινωνία" }
    ] }
  ];

  var current = document.body.getAttribute("data-page") || "";

  function link(item) {
    var a = '<a href="' + item.href + '"' + (item.page === current ? ' class="active" aria-current="page"' : "") + ">" + item.label;
    if (item.el) a += ' <small lang="el">/ ' + item.el + "</small>";
    return a + "</a>";
  }

  var html = "";
  MENU.forEach(function (item) {
    if (item.sub) {
      var inSub = item.sub.some(function (s) { return s.page === current; });
      html += '<li class="has-sub">';
      html += item.href ? link(item) : '<button type="button" class="sub-toggle' + (inSub ? " active" : "") + '" aria-expanded="false">' + item.label + "</button>";
      html += '<ul class="submenu">' + item.sub.map(function (s) { return "<li>" + link(s) + "</li>"; }).join("") + "</ul></li>";
    } else {
      html += "<li>" + link(item) + "</li>";
    }
  });

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="index.html">Greeks in <span>Delaware Valley</span></a>' +
      '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav">☰ Menu</button>' +
      '<nav class="main-nav" id="main-nav" aria-label="Main"><ul>' + html + "</ul></nav></div>";

    var toggle = header.querySelector(".menu-toggle");
    var nav = header.querySelector(".main-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    header.querySelectorAll("button.sub-toggle").forEach(function (b) {
      b.addEventListener("click", function () {
        var li = b.parentNode, open = li.classList.toggle("open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (!header.contains(e.target)) {
        header.querySelectorAll("li.open").forEach(function (li) { li.classList.remove("open"); });
      }
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="footer-inner">' +
      "<div><strong>Greeks in Delaware Valley</strong><br>Connecting Greeks in the Delaware Valley · <span lang=\"el\">Φέρνουμε κοντά τους Έλληνες της Delaware Valley</span></div>" +
      '<div><a href="contact.html">Contact / Επικοινωνία</a></div>' +
      "</div>";
  }
})();
