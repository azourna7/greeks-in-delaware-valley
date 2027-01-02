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
      { page: "medical", href: "professionals.html#medical", label: "Medical", el: "Υγεία" },
      { page: "dentists", href: "professionals.html#dentists", label: "Dentists & Orthodontists", el: "Οδοντίατροι & Ορθοδοντικοί" },
      { page: "pharmacies", href: "professionals.html#pharmacies", label: "Pharmacies", el: "Φαρμακεία" },
      { page: "law", href: "professionals.html#law", label: "Law", el: "Νομικοί" },
      { page: "accountants", href: "professionals.html#accountants", label: "Accountants", el: "Λογιστές" },
      { page: "insurance", href: "professionals.html#insurance", label: "Insurance & Financial", el: "Ασφάλειες" },
      { page: "technicians", href: "professionals.html#technicians", label: "Technicians", el: "Τεχνίτες" },
      { page: "real-estate", href: "professionals.html#real-estate", label: "Real Estate", el: "Μεσίτες" },
      { page: "restaurants", href: "professionals.html#restaurants", label: "Restaurants", el: "Εστιατόρια" },
      { page: "groceries", href: "professionals.html#groceries", label: "Groceries & Bakeries", el: "Παντοπωλεία & Φούρνοι" },
      { page: "salons", href: "professionals.html#salons", label: "Hair Salons", el: "Κομμωτήρια" },
      { page: "auto", href: "professionals.html#auto", label: "Car Dealers & Auto Repair", el: "Αυτοκίνητα & Συνεργεία" },
      { page: "cleaning", href: "professionals.html#cleaning", label: "Cleaning Services", el: "Συνεργεία καθαρισμού" },
      { page: "events", href: "professionals.html#events", label: "Events", el: "Εκδηλώσεις" },
      { page: "others", href: "professionals.html#others", label: "Others", el: "Άλλοι" }
    ] },
    { page: "newsletter", href: "newsletter.html", label: "Newsletter" },
    { page: "more", label: "More...", sub: [
      { page: "calendar", href: "calendar.html", label: "Calendar", el: "Ημερολόγιο" },
      { page: "history", href: "history.html", label: "History", el: "Ιστορία" },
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
      "<div><strong>Greeks in Delaware Valley</strong><p>Connecting Greeks in the Delaware Valley<br><span lang=\"el\">Φέρνουμε κοντά τους Έλληνες της Delaware Valley</span></p></div>" +
      '<div><div class="footer-title">Directory / Κατάλογος</div><ul>' +
      '<li><a href="churches.html">Churches / <span lang="el">Ενορίες</span></a></li>' +
      '<li><a href="clubs.html">Clubs / <span lang="el">Σύλλογοι</span></a></li>' +
      '<li><a href="schools.html">Schools / <span lang="el">Σχολεία</span></a></li>' +
      '<li><a href="professionals.html">Professionals / <span lang="el">Επαγγελματίες</span></a></li></ul></div>' +
      '<div><div class="footer-title">More / Περισσότερα</div><ul>' +
      '<li><a href="calendar.html">Calendar / <span lang="el">Ημερολόγιο</span></a></li>' +
      '<li><a href="newsletter.html">Newsletter</a></li>' +
      '<li><a href="history.html">History / <span lang="el">Ιστορία</span></a></li>' +
      '<li><a href="contact.html">Contact / <span lang="el">Επικοινωνία</span></a></li></ul></div>' +
      "</div>";
  }

  // Search box on directory pages: hides entries that don't match.
  var filter = document.getElementById("filter");
  if (filter) {
    var norm = function (t) {
      return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ");
    };
    filter.addEventListener("input", function () {
      var q = norm(filter.value.trim()), shown = 0;
      document.querySelectorAll("main .entry").forEach(function (e) {
        var items = e.querySelectorAll("ul.plain > li");
        if (items.length) {
          var any = false;
          items.forEach(function (li) {
            var ok = !q || norm(li.textContent).indexOf(q) > -1 || norm(e.querySelector("h3") ? e.querySelector("h3").textContent : "").indexOf(q) > -1;
            li.hidden = !ok; if (ok) any = true;
          });
          e.hidden = !any; if (any) shown++;
        } else {
          var ok = !q || norm(e.textContent).indexOf(q) > -1;
          e.hidden = !ok; if (ok) shown++;
        }
      });
      document.querySelectorAll("main .group, main .box").forEach(function (g) {
        g.hidden = !!q && !g.querySelector(".entry:not([hidden])");
      });
      var none = document.getElementById("no-results");
      if (none) none.hidden = shown > 0;
    });
  }
})();

/* Category links: stop below the sticky category bar, so it never covers the listings */
(function () {
  var bar = document.querySelector('.toolbar');
  if (!bar) return;
  function fit() {
    var cs = getComputedStyle(bar);
    document.documentElement.style.scrollPaddingTop =
      cs.position === 'sticky' ? (parseFloat(cs.top) || 0) + bar.offsetHeight + 12 + 'px' : '';
  }
  function toHash() {
    var id = location.hash.slice(1), el = id && document.getElementById(id);
    if (el) el.scrollIntoView();
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', function () { fit(); toHash(); });
})();
