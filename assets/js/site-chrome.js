(function () {
    var root = window.SITE_ROOT || "";
    var lang = window.SITE_LANG || "ar";
    var page = window.SITE_PAGE || "home";

    var PAGES = {
        home: "index.html",
        contact: "page-contact.html",
        privacy: "page-privacy.html",
        terms: "page-terms.html"
    };

    // Arabic lives at the site root (default language); English lives in /en/.
    var crossHref = (lang === "ar")
        ? (root + "en/" + PAGES[page])
        : (root + PAGES[page]);

    // Anchors to homepage sections: on the homepage itself use "#id",
    // on any other page link back to the homepage section.
    function anchor(id) {
        return page === "home" ? ("#" + id) : ("index.html#" + id);
    }

    var t = lang === "ar" ? {
        gdprTitle: "استخدام ملفات تعريف الارتباط",
        gdprBody: 'نحن نستخدم ملفات تعريف الارتباط لضمان أفضل تجربة على موقعنا. باستمرار استخدام موقعنا، فإنك توافق على استخدامنا لها، وفق <a href="page-privacy.html" class="uc-link text-underline">سياسة الخصوصية</a> و<a href="page-terms.html" class="uc-link text-underline">الشروط والأحكام</a>.',
        gdprAccept: "قبول",
        navHome: "الرئيسية",
        navAbout: "من نحن",
        navServices: "خدماتنا",
        navFleet: "أسطولنا",
        navFaq: "الأسئلة الشائعة",
        navContact: "اتصل بنا",
        navPrivacy: "سياسة الخصوصية",
        navTerms: "الشروط والأحكام",
        langSwitch: "English",
        bookBtn: "احجز رحلتك",
        selectTheme: "اختر المظهر:",
        darkToggleSr: "تبديل الوضع الليلي",
        footerTagline: "رعايتكم هي مهمتنا الأولى.",
        footerHome: "الرئيسية",
        footerContact: "اتصل بنا",
        footerWhatsapp: "واتساب",
        footerDesc: "متخصصون في النقل الطبي الآمن والموثوق",
        footerAddress: "الرياض، المملكة العربية السعودية &mdash; متاح على مدار الساعة",
        footerRights: "درب الهمم &copy; " + new Date().getFullYear() + "، جميع الحقوق محفوظة.",
        footerPrivacy: "سياسة الخصوصية",
        footerTerms: "الشروط والأحكام",
        logoAlt: "درب الهمم"
    } : {
        gdprTitle: "GDPR Compliance",
        gdprBody: 'We use cookies to ensure you get the best experience on our website. By continuing to use our site, you accept our use of cookies, <a href="page-privacy.html" class="uc-link text-underline">privacy policy</a> and <a href="page-terms.html" class="uc-link text-underline">terms of service</a>.',
        gdprAccept: "Accept",
        navHome: "Home",
        navAbout: "About",
        navServices: "Services",
        navFleet: "Fleet",
        navFaq: "FAQ",
        navContact: "Contact",
        navPrivacy: "Privacy Policy",
        navTerms: "Terms & Conditions",
        langSwitch: "العربية",
        bookBtn: "Book Your Trip",
        selectTheme: "Select theme:",
        darkToggleSr: "Dark mode toggle",
        footerTagline: "Your care is our mission.",
        footerHome: "Home",
        footerContact: "Contact Us",
        footerWhatsapp: "WhatsApp",
        footerDesc: "Specialists in safe and reliable medical transport",
        footerAddress: "Riyadh, Saudi Arabia &mdash; available 24/7",
        footerRights: "Drrb Alhimam &copy; " + new Date().getFullYear() + ", All rights reserved.",
        footerPrivacy: "Privacy policy",
        footerTerms: "Terms of use",
        logoAlt: "Drrb Alhimam"
    };

    var logo = root + "assets/images/brand/logo.png";
    var logoWhite = root + "assets/images/brand/logo-white.png";

    var headerHtml = ''
        + '<div id="uc-gdpr-notification" class="uc-gdpr-notification uc-notification ltr:start-0 ltr:end-auto rtl:end-0 rtl:start-auto top-auto bottom-0 lg:m-2">'
        + '  <div class="uc-notification-message vstack lg:hstack items-end gap-2 lg:gap-4 lg:p-3 bg-white text-dark border rounded-1-5">'
        + '    <a id="uc-close-gdpr-notification" class="uc-notification-close text-dark rtl:start-0 rtl:end-auto rtl:ms-2" data-uc-close></a>'
        + '    <div class="vstack"><h2 class="h5 ft-primary fw-bold -ls-1 m-0 text-dark">' + t.gdprTitle + '</h2><p class="fs-6 mt-1">' + t.gdprBody + '</p></div>'
        + '    <button class="btn btn-sm btn-primary px-2" id="uc-accept-gdpr">' + t.gdprAccept + '</button>'
        + '  </div>'
        + '</div>'
        + '<div id="uc-menu-panel" data-uc-offcanvas="overlay: true; flip: true;">'
        + '  <div class="uc-offcanvas-bar bg-white text-dark dark:bg-gray-900 dark:text-white">'
        + '    <header class="uc-offcanvas-header hstack justify-between items-center pb-2 bg-white dark:bg-gray-900">'
        + '      <div class="uc-logo"><a href="index.html" class="h5 text-none text-gray-900 dark:text-white"><img class="w-32px" src="' + logo + '" alt="' + t.logoAlt + '"></a></div>'
        + '      <button class="uc-offcanvas-close rtl:end-auto rtl:start-0 m-1 mt-2 icon-3 btn border-0 dark:text-white dark:text-opacity-50 hover:text-primary hover:rotate-90 duration-150 transition-all" type="button"><i class="unicon-close"></i></button>'
        + '    </header>'
        + '    <div class="panel">'
        + '      <ul class="nav-y gap-narrow fw-medium fs-6" data-uc-nav>'
        + '        <li><a href="index.html">' + t.navHome + '</a></li>'
        + '        <li><a href="' + anchor('features') + '">' + t.navAbout + '</a></li>'
        + '        <li><a href="' + anchor('key_features') + '">' + t.navServices + '</a></li>'
        + '        <li><a href="' + anchor('solutions') + '">' + t.navFleet + '</a></li>'
        + '        <li><a href="page-contact.html">' + t.navContact + '</a></li>'
        + '        <li><a href="page-privacy.html">' + t.navPrivacy + '</a></li>'
        + '        <li><a href="page-terms.html">' + t.navTerms + '</a></li>'
        + '        <li><a href="' + crossHref + '">' + t.langSwitch + '</a></li>'
        + '      </ul>'
        + '      <div class="py-2 hstack gap-2 mt-4 bg-white dark:bg-gray-900" data-uc-sticky="position: bottom">'
        + '        <div class="vstack gap-1"><span class="fs-7 opacity-60">' + t.selectTheme + '</span>'
        + '          <div class="darkmode-trigger" data-darkmode-switch=""><label class="switch"><input type="checkbox"><span class="slider fs-5"></span></label></div>'
        + '        </div>'
        + '      </div>'
        + '    </div>'
        + '  </div>'
        + '</div>'
        + '<div class="backtotop-wrap position-fixed ltr:end-0 ltr:start-auto rtl:start-0 rtl:end-auto top-auto bottom-0 z-99 m-2 vstack">'
        + '  <div class="darkmode-trigger cstack w-40px h-40px rounded-circle text-none bg-gray-100 dark:bg-gray-700 dark:text-white" data-darkmode-toggle="">'
        + '    <label class="switch"><span class="sr-only">' + t.darkToggleSr + '</span><input type="checkbox"><span class="slider fs-5"></span></label>'
        + '  </div>'
        + '  <a class="btn btn-sm bg-primary text-white w-40px h-40px rounded-circle" href="to_top" data-uc-backtotop><i class="icon-2 unicon-chevron-up"></i></a>'
        + '</div>'
        + '<header class="uc-header header-fourteen uc-navbar-sticky-wrap z-999 uc-dark" data-uc-sticky="start: 100vh; animation: uc-animation-slide-top; sel-target: .uc-navbar-container; cls-active: uc-navbar-sticky; cls-inactive: uc-navbar-transparent; end: !*;">'
        + '  <nav class="uc-navbar-container rounded-pill ltr:ps-1 rtl:pe-1 border-0 uc-navbar-float ft-tertiary z-1" data-anime="translateY: [-40, 0]; opacity: [0, 1]; easing: easeOutExpo; duration: 750; delay: 0;">'
        + '    <div class="uc-navbar-main"><div class="container">'
        + '      <div class="uc-navbar min-h-64px lg:min-h-80px text-gray-900 dark:text-white" data-uc-navbar=" animation: uc-animation-slide-top-small; duration: 150;">'
        + '        <div class="uc-navbar-left"><div class="uc-logo header-logo">'
        + '          <a class="panel text-none ltr:lg:ms-2 ltr:xl:ms-3 rtl:lg:ms-2 rtl:xl:ms-3" href="index.html"><img src="' + logoWhite + '" alt="' + t.logoAlt + '"></a>'
        + '        </div></div>'
        + '        <div class="uc-navbar-right">'
        + '          <ul class="uc-navbar-nav gap-3 xl:gap-5 d-none lg:d-flex fs-5 fw-medium">'
        + '            <li><a href="' + anchor('features') + '">' + t.navAbout + '</a></li>'
        + '            <li><a href="' + anchor('key_features') + '">' + t.navServices + '</a></li>'
        + '            <li><a href="' + anchor('solutions') + '">' + t.navFleet + '</a></li>'
        + '            <li><a href="' + anchor('faq') + '">' + t.navFaq + '</a></li>'
        + '            <li><a href="page-contact.html">' + t.navContact + '</a></li>'
        + '          </ul>'
        + '          <a href="' + crossHref + '" class="hstack gap-1 text-none fw-medium d-none xl:d-flex ltr:ms-2 ltr:xl:ms-3 rtl:me-2 rtl:xl:me-3" lang="' + (lang === 'en' ? 'ar' : 'en') + '" hreflang="' + (lang === 'en' ? 'ar' : 'en') + '"><i class="icon icon-1 unicon-wikis"></i><span>' + t.langSwitch + '</span></a>'
        + '          <a class="btn btn-md fs-6 lg:px-4 rounded-pill text-dark bg-white hover:bg-secondary hover:text-white d-none lg:d-flex" href="https://wa.me/966539799980" target="_blank" rel="noopener"><span>' + t.bookBtn + '</span></a>'
        + '          <a href="#uc-menu-panel" class="uc-menu-trigger btn btn-md btn-secondary w-40px h-40px rounded-circle p-0 d-inline-flex lg:d-none" data-uc-toggle></a>'
        + '        </div>'
        + '      </div>'
        + '    </div></div>'
        + '  </nav>'
        + '</header>';

    var footerHtml = ''
        + '<footer id="uc-footer" class="uc-footer panel overflow-hidden ft-tertiary ">'
        + '  <div class="footer-outer py-6 lg:py-8 xl:py-9 dark:text-white"><div class="uc-footer-content"><div class="container">'
        + '    <div class="uc-footer-inner vstack gap-4 lg:gap-6 xl:gap-8">'
        + '      <div class="uc-footer-widgets panel"><div class="row child-cols-6 sm:child-cols col-match g-4">'
        + '        <div class="col-12 sm:col-6 lg:col-3 xl:col-auto"><div class="panel vstack items-start gap-3 xl:gap-4 xl:w-350px">'
        + '          <a href="index.html" style="width: 140px"><img src="' + logo + '" alt="' + t.logoAlt + '"></a>'
        + '          <p class="fs-6 opacity-70">' + t.footerTagline + '</p>'
        + '        </div></div>'
        + '        <div><ul class="nav-y gap-2 fs-6 xl:fs-5"><li><a href="index.html">' + t.footerHome + '</a></li><li><a href="page-contact.html">' + t.footerContact + '</a></li></ul></div>'
        + '        <div><ul class="nav-y gap-2 fs-6 xl:fs-5"><li><a href="tel:+966539799980">+966 53 979 9980</a></li><li><a href="mailto:info@drrb-alhimam.com">info@drrb-alhimam.com</a></li><li><a href="https://wa.me/966539799980" target="_blank" rel="noopener">' + t.footerWhatsapp + '</a></li></ul></div>'
        + '        <div class="col-12 lg:col-5"><div class="panel"><p class="fs-6 xl:fs-5 mb-2 dark:text-white">' + t.footerDesc + '</p><p class="fs-6 opacity-70">' + t.footerAddress + '</p></div></div>'
        + '      </div></div>'
        + '      <div class="uc-footer-bottom panel vstack sm:hstack gap-2 justify-between items-center text-center pt-4 border-top text-gray-400 dark:text-gray-200">'
        + '        <p>' + t.footerRights + '</p>'
        + '        <ul class="nav-x gap-1"><li><a href="page-privacy.html">' + t.footerPrivacy + '</a></li><li class="mx-2 lg:mx-3"><a href="page-terms.html">' + t.footerTerms + '</a></li></ul>'
        + '      </div>'
        + '    </div>'
        + '  </div></div></div>'
        + '</footer>';

    var headerRoot = document.getElementById('site-header');
    var footerRoot = document.getElementById('site-footer');
    if (headerRoot) headerRoot.outerHTML = headerHtml;
    if (footerRoot) footerRoot.outerHTML = footerHtml;
})();
