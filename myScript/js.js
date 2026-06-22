$(document).ready(function () {

    // ==========================================
    // 1. تنظیمات تغییر دایرکشن (RTL/LTR)
    // ==========================================
    function setDirection(dir) {
        $("html").attr("dir", dir);
        
        // تغییر ظاهر دکمه (کلاس active)
        var $switchBtn = $("#dir-switch .thumb");
        if (dir === "rtl") {
            $switchBtn.text("🌐"); // یا آیکون مورد نظر
            $switchBtn.closest(".switch-dir").addClass("active");
        } else {
            $switchBtn.text("🌐"); // یا آیکون مورد نظر
            $switchBtn.closest(".switch-dir").removeClass("active");
        }
        
        // ذخیره در لوکال استوریج
        localStorage.setItem("dir", dir);
        
        // تغییر فایل CSS مرتبط
        if (dir === "ltr") {
            $("#ltr-css").attr("href", "/Css/style-ltr.css");
        } else {
            $("#ltr-css").attr("href", ""); // یا مسیر فایل RTL پیش‌فرض
        }
    }

    // بارگذاری وضعیت ذخیره شده هنگام لود صفحه
    var savedDir = localStorage.getItem("dir") || "rtl";
    setDirection(savedDir);

    // اتصال رویداد کلیک به دکمه تغییر جهت
    // نکته مهم: این کد باید داخل ready باشد تا المنت #dir-switch پیدا شود
    $(document).on('click', '#dir-switch', function(e) {
        e.preventDefault();
        e.stopPropagation(); // جلوگیری از تداخل با سایر رویدادها
        
        var currentDir = $("html").attr("dir");
        var newDir = (currentDir === "rtl") ? "ltr" : "rtl";
        
        setDirection(newDir);
    });

    // ==========================================
    // 2. تنظیمات حالت دارک (Dark Mode)
    // ==========================================
    let isDarkMode = localStorage.getItem('darkMode') === 'enabled';

    function enableDarkMode() {
        $('body').addClass('dark-theme');
        localStorage.setItem('darkMode', 'enabled');
    }

    function disableDarkMode() {
        $('body').removeClass('dark-theme');
        localStorage.setItem('darkMode', null);
    }

    if (isDarkMode) {
        enableDarkMode();
        $('#nightModeSwitch').prop('checked', true);
    }

    $('#nightModeSwitch').change(function () {
        if (this.checked) {
            enableDarkMode();
        } else {
            disableDarkMode();
        }
    });

    // ==========================================
    // 3. تنظیمات تم و رنگ (Theme & Colors)
    // ==========================================
    // رنگ‌دهی اولیه به دکمه‌های انتخاب رنگ
    $(".btn-color").each(function(){
        let colorValue = $(this).val();
        $(this).css("background-color", colorValue);
    });

    // تغییر تم با کلیک روی رنگ‌ها
    $(".btn-color").click(function(){
        let colorValue = $(this).val();
        document.documentElement.style.setProperty('--main-color', colorValue);
        let colorText = $(this).attr('data-color');
        $(":root").css("--text-color", colorText);
        
        localStorage.setItem("mainColor", colorValue);
        localStorage.setItem("textColor", colorText);
    });

    // بازخوانی رنگ از local storage
    let storedColor = localStorage.getItem("mainColor");
    if (storedColor) {
        document.documentElement.style.setProperty('--main-color', storedColor);
    }
    let storedColorText = localStorage.getItem("textColor");
    if (storedColorText) {
        $(":root").css("--text-color", storedColorText);
    }

    // ==========================================
    // 4. منوها و سایدبار (Sidebar & Menus)
    // ==========================================
    // فعال کردن آیتم منو
    $('ul.nav-bar li.nav-item').click(function () {
        $('a.nav-link').removeClass('active')
        $(this).children('a.nav-link').addClass('active')
    });

    $('ul.list-collapse li').click(function () {
        $('ul.list-collapse li a').removeClass('active-two')
        $(this).children('a').addClass('active-two')
    });

    // باز و بسته کردن سایدبار
    $('.hamburger-button').on('click', function () {
        $('#sidebarMenu').toggleClass('open-sidebar');
    });

    $('main').click(function () {
        $('#sidebarMenu').removeClass('open-sidebar');
    });

    $('.closed').click(function () {
        $('#sidebarMenu').removeClass('open-sidebar');
    });

    // ==========================================
    // 5. باکس تنظیمات و جستجو (Settings & Search)
    // ==========================================
    $('.setting-btn').click(function () {
        $('.box-setting').toggleClass('active')
    });

    $('.btn-search').click(function () {
        $('.box-search').slideToggle()
    });

    // فیلتر جدول (جستجو در جدول مودال)
    $("#search").on("keyup", function () {
        let value = $(this).val().toLowerCase();
        $(".table tr").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1)
        });
    });

    // ==========================================
    // 6. فرم‌ها و اعتبارسنجی (Forms & Validation)
    // ==========================================
    $('input[required], textarea[required]').on('invalid', function () {
        this.setCustomValidity('وارد کردن این قسمت الزامی است');
    });

    // نمایش/مخفی کردن پسورد
    $('.input-group .show').click(function () {
        $('.input-group .show i').toggleClass('fa-eye-slash');
        if ($('#password').attr('type') === 'password') {
            $('#password').attr('type', 'text')
        } else {
            $('#password').attr('type', 'password');
        }
    });

    $('input[type="password"]').on('invalid', function () {
        if (this.validity.valueMissing) {
            this.setCustomValidity("وارد کردن پسورد الزامی است");
        } else if (this.validity.typeMismatch) {
            this.setCustomValidity("وارد کردن پسورد الزامی است");
        }
    });

    // ==========================================
    // 7. ابزارهای مختلف (Utilities & Others)
    // ==========================================
    // دسترسی‌ها
    $('#Decor li i').on('click', function (e) {
        e.stopPropagation();
        $(this).parent('li').children('ul').slideToggle();
        $(this).toggleClass('check-box');
    });

    $('.card-toolbar').click(function () {
        $(this).children('.menu-sub').slideToggle()
    });

    $('div.menu-sub ul>li:has(ul)').children('a').append('<i class="fa-solid fa-angle-left"></i>');

    // چک‌باکس انتخاب همه
    $('#checkAll').change(function () {
        let status = $(this).is(':checked');
        $('.form-check-input').prop('checked', status);
    });

    $('.form-check-input').change(function () {
        let AllCheckboxCount = $('.form-check-input').length;
        let AllSelectedCheckboxCount = $('.form-check-input:checked').length;
        if (AllCheckboxCount === AllSelectedCheckboxCount) {
            $('#checkAll').prop('checked', true)
        } else {
            $('#checkAll').prop('checked', false)
        }
    });

    // تولتیپ‌ها
    $('[data-toggle="tooltip"]').tooltip();

    // دکمه‌های بالای صفحه (Top Buttons)
    $('.box-btn-top button').click(function () {
        $('.btn-style').removeClass('active')
        $(this).addClass('active')
    });

    // پیکربندی تاریخ‌نما و ساعت‌نما (فقط اگر المان وجود داشته باشد)
    if ($('.datepicker').length) {
        $('.datepicker').datepicker();
    }
    if ($('.clockpicker').length) {
        $('.clockpicker').clockpicker();
    }


     // کد سوییچ دکمه برای تغییر تسک ها
    $('#toggle').change(function() {
            if ($(this).is(':checked')) {
                $('.card-task ').removeClass('notshow');
                $('.card-task ').addClass('notshow');
            } else {
                $('.card-task ').addClass('notshow');
                $('.card-task ').removeClass('notshow');
            }
        });
});