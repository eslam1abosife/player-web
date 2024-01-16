$(".tp-hero-talk").hover(
    function () {
        $(".tp-hero-talk-text").addClass('active');
    }, function () {
        $(".tp-hero-talk-text").removeClass('active');
    }
);

$(".tp-hero-talk").on("click", initiatePlayer);

$("#icon-close-main").on("click", closePlayer);

$(".btn-tutorial").on("click", handleBtnTutorial);
$(".btn-settings").on("click", handleBtnSettings);
var tutImageSrc = {initial:"", new:""};
function handleBtnTutorial() {
    if ($(".settings-card").is(':visible'))
        $(".btn-settings").trigger("click")
    $(".tutorial-card").toggle();
    var image = $(".btn-tutorial img");
    if (!tutImageSrc.initial.length)
        tutImageSrc.initial = image.attr("src");
    tutImageSrc.new = (tutImageSrc.initial === image.attr("src")) ? "https://tamkin.app/assets/tamkin_website/img/player/close.svg" : tutImageSrc.initial;
    image.attr("src", tutImageSrc.new);
}
var setImageSrc = {initial:"", new:""};
function handleBtnSettings(){
    if ($(".tutorial-card").is(':visible'))
        $(".btn-tutorial").trigger("click")
    $(".settings-card").toggle();
    var image = $(".btn-settings img");
    if (!setImageSrc.initial.length)
        setImageSrc.initial = image.attr("src");
    setImageSrc.new = (setImageSrc.initial === image.attr("src")) ? "https://tamkin.app/assets/tamkin_website/img/player/close.svg" : setImageSrc.initial;
    image.attr("src", setImageSrc.new);
}
function closeOpenCards(){
    if ($(".settings-card").is(':visible')) {
        $(".btn-settings").trigger("click")
    }
    if ($(".tutorial-card").is(':visible')) {
        $(".btn-tutorial").trigger("click")
    }
}
$("#about").on("click", function () {
    // $(".talk-content").hide();
    $("#about-content").show();
});

$("#icon-close-about").on("click", function () {
    // $(".talk-content").show();
    $("#about-content").hide();
});
$("#tutorial").on("click", function () {
    // $(".talk-content").hide();
    $("#tutorial-content").show();
});

$(".check-rate .item").on("click", function () {
    $(".rate-translate .btn-bg").addClass("btn-confirm");
});
$("#confirm-rate").on("click", function () {
    $("#loader-finish-rate").show();
    $("#finish-rate").show();

    $("#loader-finish-rate").show().delay(3000).fadeOut();
    $("#finish-rate").show().delay(6000).fadeOut();

    $("#rate-translate-content").hide();
    // $("#finish-rate").toggle();
    // $(".talk-content").show();

});


$("#btn-tutorial-menu").on("click", function () {
    // $(".talk-content").toggle();
    $('#tutorial-menu').addClass('active');
});

// Show the tutorial card at the given index
function showCard(index, cards, links, cardsContainer) {
    var prevBtn = $(cardsContainer + ' .prevBtn')
    if (index == 0) {
        prevBtn.css('visibility', 'hidden');
    }else{
        prevBtn.css('visibility', 'visible');
    }
    if (index === cards.length - 1 ) {
        $(cardsContainer + " .nextBtn").hide();
        $(cardsContainer + " .doneBtn").show();
        links.removeClass("active");
    }else{
        $(cardsContainer + " .doneBtn").hide();
        $(cardsContainer + " .nextBtn").show();
    }
    
    // add highlighting border around icon close main in translation tutorial
    if (index === cards.length - 2 && cardsContainer == '#translation-tutorial-container'){
        $('#icon-close-main').addClass("tut-active");
    }else{
        if($('#icon-close-main').hasClass("tut-active"))
            $('#icon-close-main').removeClass("tut-active");
    }

    cards.hide(); // Hide all cards
    cards.eq(index).show(); // Show the card at the specified index
    links.removeClass('active'); // Remove "active" class from all links
    links.eq(index).addClass('active'); // Add "active" class to the link at the specified index
}

$("#tutorial-config-btn").on("click", function () {
    
    $("#tutorial-menu").removeClass("active");
    $("#tutorial-config").addClass('active');
    $("#links-container").hide();
    $("#tutorial-content").hide();
    $(".btn-tutorial").trigger('click'); // $(".tutorial-card").hide();
    $(".btns-config").addClass("active").show();

    var $cards = $('.item-menu-config'); // Select all cards
    var $links = $('.btns-config .menu-link');
    var currentIndexConfig = 0; // Index of the currently displayed card
    var cardsContainer = "#tutorial-config";

    // Display the first card initially
    showCard(currentIndexConfig, $cards, $links, cardsContainer);
    // Previous button click event handler
    $('#tutorial-config .prevBtn').click(function () {
        currentIndexConfig = currentIndexConfig > 0 ? currentIndexConfig - 1 : 0; // Decrement the index
        showCard(currentIndexConfig, $cards, $links, cardsContainer);
    });
    // Next button click event handler
    $('#tutorial-config .nextBtn').click(function () {
        currentIndexConfig++;
        showCard(currentIndexConfig, $cards, $links, cardsContainer);
    });

    $("#tutorial-config .doneBtn, #tutorial-config .icon-close-side").on("click", function () {
        $links.removeClass("active");
        $('#tutorial-menu').removeClass("active");
        $('#tutorial-config').removeClass("active");
        $(".btns-config").hide();
        $("#links-container").show();
        $("#tutorial-config .nextBtn").show();
        $("#tutorial-config .doneBtn").hide();
    });

});

$("#tutorial-info-btn").on("click", function () {
    
    $("#tutorial-menu").removeClass("active");
    $("#tutorial-info").addClass('active');
    $("#links-container").hide();
    $("#tutorial-content").hide();
    $(".btn-tutorial").trigger('click'); // $(".tutorial-card").hide();
    $(".btns-info").addClass("active").show();

    var $cards = $('.item-menu-info'); // Select all cards
    var $links = $('.btns-info .menu-link');
    var currentIndexInfo = 0; // Index of the currently displayed card
    var cardsContainer = "#tutorial-info";
    // Display the first card initially
    showCard(currentIndexInfo, $cards, $links, cardsContainer);
    // Previous button click event handler
    $('#tutorial-info .prevBtn').click(function () {
        currentIndexInfo = currentIndexInfo > 0 ? currentIndexInfo - 1 : 0; // Decrement the index
        showCard(currentIndexInfo, $cards, $links, cardsContainer);
    });
    // Next button click event handler
    $('#tutorial-info .nextBtn').click(function () {
        currentIndexInfo++;
        showCard(currentIndexInfo, $cards, $links, cardsContainer);
    });
    $("#tutorial-info .doneBtn, #tutorial-info .icon-close-side").on("click", function () {
        $links.removeClass("active");
        $('#tutorial-menu').removeClass("active");
        $('#tutorial-info').removeClass("active");
        $(".btns-info").hide();
        $("#links-container").show();
        $("#tutorial-info .nextBtn").show();
        $("#tutorial-info .doneBtn").hide();
    });

});

// translation tutorial
$("#btn-tutorial-translation").on("click", function () {
    $("#tutorial-content").hide();
    $(".btn-tutorial").trigger('click'); // $(".tutorial-card").hide();
    $('#translation-tutorial-container').addClass('active');
    $("#player-card #links-container").addClass("active");

    var $cards = $('.item-menu-translation'); // Select all cards
    var $links = $('#links-container .menu-link');
    var currentIndexTranslation = 0; // Index of the currently displayed card
    var cardsContainer = "#translation-tutorial-container";
    // Display the first card initially
    showCard(currentIndexTranslation, $cards, $links, cardsContainer);
    // Previous button click event handler
    $('#translation-tutorial-container .prevBtn').click(function () {
        currentIndexTranslation = currentIndexTranslation > 0 ? currentIndexTranslation - 1 : 0; // Decrement the index
        showCard(currentIndexTranslation, $cards, $links, cardsContainer);
    });
    // Next button click event handler
    $('#translation-tutorial-container .nextBtn').click(function () {
        currentIndexTranslation++;
        showCard(currentIndexTranslation, $cards, $links, cardsContainer);
    });
});

// should be outside $("#start-menu").on("click") just in case the icon-close-side is clicked before
// #start-menu click then the coming function will not be executed
$("#translation-tutorial-container .doneBtn, #translation-tutorial-container .icon-close-side").on("click", function () {
    var $links = $('#links-container .menu-link');
    $links.removeClass("active");
    $("#links-container").removeClass("active");
    $('#translation-tutorial-container').removeClass("active");
    $("#translation-tutorial-container .nextBtn").show();
    $("#translation-tutorial-container .doneBtn").hide();
});





$(".icon-close-side").on("click", function () {
    $(this).closest('.side-menu-card').removeClass('active');
    // $("#player-card #links-container").removeClass("active");
    // $('#links-container .menu-link').removeClass("active");
    $('#start-menu').off();
});

$("#icon-close-rate").on("click", function () {
    $(this).closest('#rate-translate-content').hide();
});
$("#icon-close-tutorial").on("click", function () {
    $(this).closest('#tutorial-content').hide();
    $('#tutorial-menu').removeClass('active');
});

// start button background 
var clickCountBackground = 1;
var backgroundText, initialBackgroundText;
var trans = 1;
backgroundText = initialBackgroundText = window.tmk_trans_background_100;
$('#set-background').click(function () {
    clickCountBackground++;
    if (clickCountBackground > 3) {
        clickCountBackground = 1;
    }
    if (clickCountBackground === 1) {
        backgroundText = window.tmk_trans_background_100;
        trans = 1;
    } else if (clickCountBackground === 2) {
        backgroundText = window.tmk_trans_background_50;
        trans = 0.5;
    } else if (clickCountBackground === 3) {
        backgroundText = window.tmk_trans_transparent;
        trans = 0;
    }
    $('.change-background-card').text(backgroundText);
    var computedColor = $('#player-card').css('background-color');
    var rgbValues = computedColor.match(/\d+/g).slice(0, 3);
    $('#player-card').css('background-color', 'rgba(' + rgbValues.join(', ') + ', ' + trans + ')');
});
$('#set-background').hover(function () {
    if(!$('.change-background-card').text().trim());
    $('.change-background-card').text(initialBackgroundText);
    $('.change-background-card').css('visibility', 'visible');
}, function () {
    $('.change-background-card').css('visibility', 'hidden');
    // $('.change-background-card').text("");
});
// end button background 
var contrastImageSrc = {initial:"", new:""};
$("#set-contrast").on("click", function () {
    $("#player-card").toggleClass("contrast-style");
    var image = $('#set-contrast img');
    if (!contrastImageSrc.initial.length)
        contrastImageSrc.initial = image.attr("src"); // night.svg
    contrastImageSrc.new = (contrastImageSrc.initial === image.attr("src")) ? "https://tamkin.app/assets/tamkin_website/img/player/day.svg" : contrastImageSrc.initial;
    image.attr("src", contrastImageSrc.new);
    // remove background color set by the set-background btn for the contrast change to take effect
    $("#player-card").css('background-color', '');
    $('.change-background-card').text(initialBackgroundText);
    clickCountBackground = 1
});
$("#set-position").on("click", function () {
    $("#player-card").toggleClass("left");
});

// start button speed 
var speedText = window.tmk_trans_slow;
var speed = '0.5';
var clickCountSpeed = 1;
$('.btn-change-speed').click(function () {
    closeOpenCards();
    clickCountSpeed++;
    if (clickCountSpeed > 3) {
        clickCountSpeed = 1;
    }
    if (clickCountSpeed === 1) {
        speedText = window.tmk_trans_slow;
        speed = '0.5';
    } else if (clickCountSpeed === 2) {
        speedText = window.tmk_trans_normal;
        speed = '1.0';
    } else if (clickCountSpeed === 3) {
        speedText = window.tmk_trans_fast;
        speed = '1.5';
    }
    $('.change-speed-card span').text(speedText);
    $('.btn-change-speed span').text(speed);
});

$(".btn-change-speed").hover(function () {
    $('.change-speed-card').css('visibility', 'visible');
    $(".change-speed-card span").text(speed);
}, function () {
    $('.change-speed-card').css('visibility', 'hidden');
    $(".change-speed-card span").text("");
});
// end button speed 	

// asl
$('#about-content .btn-asl').on('click', function(e){
    // show side menu
    $('#asl-translate-menu.side-menu-card').addClass('active');
    $('#about-content').hide();
    // hide (about, tutorial) menu
    $('.btn-tutorial').trigger('click');
    setTimeout(() => {
        changePlayIcon(true);
    }, 300);

})
$('#asl-translate-menu.side-menu-card .repeat').on('click', function(e){
    changePlayIcon(true);
})
$('#asl-translate-menu.side-menu-card .icon-close-side').on('click', function(e){
    $('#about-content').show()
})

// cursor events
function wrapTextNodes(elem) {
    if (outsidePlayer(elem)) {
        elem.contents().each(function () {
            if (this.nodeType === 3 && this.nodeValue.trim() !== '') {
                // Wrap the text node in a span with the text-hover class
                $(this).wrap('<span class="transWrap"></span>');
            }
            //else if (this.nodeType === 1) {wrapTextNodes($(this));}
        });
    }
}
function outsidePlayer(elem) {
    var outside =   !elem.closest('#player-card').length && 
                    !elem.closest('.player-icon-container').length && 
                    !elem.closest('.ui-keyboard').length && 
                    !elem.closest('.action-tooltip').length &&
                    elem.not('.action-tooltip').length && 
                    elem.not('input,textarea').length && 
                    elem.not('body,html').length;
    return outside;
}
function backupJQHandlers(){
    $('a, button').each(function() {
        var $el = $(this);
        if (outsidePlayer($el)) {
            var clickEvents = $._data(this, "events")?.click;
            var backedUpHandlers = [];
            $.each(clickEvents, function() {
                if (!this.namespace) {
                    this.namespace = 'default';
                }
                if (this.handler) {
                    $("#back_to_top").off("click.default", this.handler);
                    backedUpHandlers.push(this.handler)
                }
            });
            if (backedUpHandlers.length) {
                $el.addClass('tamkin__backedup').data('handlertamkin', (backedUpHandlers));
            }
        }
    })
    // todo get event handlers sey by vanilla js
}
function restoreJQHandlers(){
    $('.tamkin__backedup').each(function() {
        var $elem = $(this);
        var origHandlers = ($elem.data('handlertamkin'));
        $.each(origHandlers, function() {
            $elem.on('click.default', this)
        });
    });
}
function initiatePlayer() {
    console.log("ok");
    wrapTextNodes($('div,header,aside,main,footer,nav,section,article'));
    if(!window.attachedPlayerListeners)
        attachPlayerListeners();
    backupJQHandlers();

    var loadingTime = 6000;
    $(".tp-hero-talk").delay(300).fadeOut();
    $('#player-card').addClass('player-active');
    $("#loader").show().delay(loadingTime / 2).fadeOut();
    $("#loader-hand").show().delay(loadingTime).fadeOut();
    setTimeout(() => {
        $('body').addClass('player-actived');
    }, loadingTime);
    $("#loader-finish-rate").hide();
    $("#finish-rate").hide();
    $("#loader-get-translation").hide();

    localStorage.setItem('tamkinPlayerOpen', 1)
   
}
function closePlayer() {
    restoreJQHandlers();

    $(".tp-hero-talk").fadeIn();
    // hide the player
    $('#player-card').removeClass('player-active');
    $('body').removeClass('player-actived');
    // hide the ribbon
    $(".tp-hero-talk-text").removeClass('active');
    // hide all open side menus
    $('.side-menu-card .icon-close-side').not('#asl-translate-menu .icon-close-side').trigger('click'); 
    // to hide #asl-translate-menu.side-menu-card
    $('.side-menu-card').removeClass('active');
    // remove translatable-tamkin and non-translatable-tamkin classes
    removeHoverClasses();
    // stop opening player over pages
    localStorage.removeItem('tamkinPlayerOpen');
}
function playerCardActive() {
    return $('body').hasClass('player-actived');
    // return $('#player-card').hasClass('player-active');
}
function handleTextClick(e) {
    // e.stopImmediatePropagation();
    var $el = $(e.target);
    if (outsidePlayer($el) && playerCardActive()) {
        closeOpenCards();
        if ($el.text().trim() != '' && !$el.css('cursor').includes('icon-warning')) {
            // if the button is clicked by the user show the tooltip and translate
            // but it triggered by clicking the tooltip, make the default action of the button
            var userTriggered = e.originalEvent?.isTrusted;
            // var userTriggered = true;
            if (userTriggered) {   
                window.clickedText = $el.text();
                // show loader while sending ajax to get translation animation
                $("#loader-get-translation").show();
                setTimeout(() => {
                    $("#loader-get-translation").fadeOut();
                    changePlayIcon(true);    
                }, 3000);

                if ($el.is('a, button') || $el.closest('a, button').length) {
                    var $elPosition = $el;
                    $el = $el.closest('a, button').length ? $el.closest('a, button') : $el;
                    // e.stopImmediatePropagation();
                    e.stopPropagation(); // prevents the X from closing the dialog
                    e.preventDefault();
                    // $el.off('click')
                    showActionTooltip($el, $elPosition);
                }
            }
        }else{
            handleNonTextClick(e)
        }
    }

}

function showActionTooltip($el, $elPosition) {
    // remove any previous tooltips
    $('.action-tooltip').remove();
    // create a new one
    var actionTooltip = $('<div class="action-tooltip"></div>');
    actionTooltip.text(' '+window.tmk_trans_access_link+' ');
    actionTooltip.prepend('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.83299 16.167C6.68033 16.167 5.69766 15.7607 4.88499 14.948C4.07299 14.1353 3.66699 13.1527 3.66699 12C3.66699 10.8473 4.07299 9.86467 4.88499 9.05201C5.69766 8.23934 6.68033 7.83301 7.83299 7.83301H10.25C10.486 7.83301 10.691 7.92001 10.865 8.09401C11.0383 8.26734 11.125 8.47201 11.125 8.70801C11.125 8.94401 11.0383 9.14901 10.865 9.32301C10.691 9.49634 10.486 9.58301 10.25 9.58301H7.83299C7.13899 9.58301 6.56266 9.81234 6.10399 10.271C5.64599 10.729 5.41699 11.3053 5.41699 12C5.41699 12.6947 5.64599 13.271 6.10399 13.729C6.56266 14.1877 7.13899 14.417 7.83299 14.417H10.25C10.486 14.417 10.691 14.5037 10.865 14.677C11.0383 14.851 11.125 15.056 11.125 15.292C11.125 15.528 11.0383 15.7327 10.865 15.906C10.691 16.08 10.486 16.167 10.25 16.167H7.83299ZM9.54199 12.875C9.30599 12.875 9.10099 12.7883 8.92699 12.615C8.75366 12.441 8.66699 12.236 8.66699 12C8.66699 11.764 8.75366 11.559 8.92699 11.385C9.10099 11.2117 9.30599 11.125 9.54199 11.125H14.458C14.694 11.125 14.899 11.2117 15.073 11.385C15.2463 11.559 15.333 11.764 15.333 12C15.333 12.236 15.2463 12.441 15.073 12.615C14.899 12.7883 14.694 12.875 14.458 12.875H9.54199ZM13.75 16.167C13.514 16.167 13.309 16.08 13.135 15.906C12.9617 15.7327 12.875 15.528 12.875 15.292C12.875 15.056 12.9617 14.851 13.135 14.677C13.309 14.5037 13.514 14.417 13.75 14.417H16.167C16.861 14.417 17.4373 14.1877 17.896 13.729C18.354 13.271 18.583 12.6947 18.583 12C18.583 11.3053 18.354 10.729 17.896 10.271C17.4373 9.81234 16.861 9.58301 16.167 9.58301H13.75C13.514 9.58301 13.309 9.49634 13.135 9.32301C12.9617 9.14901 12.875 8.94401 12.875 8.70801C12.875 8.47201 12.9617 8.26734 13.135 8.09401C13.309 7.92001 13.514 7.83301 13.75 7.83301H16.167C17.3197 7.83301 18.3023 8.23934 19.115 9.05201C19.927 9.86467 20.333 10.8473 20.333 12C20.333 13.1527 19.927 14.1353 19.115 14.948C18.3023 15.7607 17.3197 16.167 16.167 16.167H13.75Z" fill="#333333"></path></svg>')
    $('body').append(actionTooltip);
    
    var offset = $elPosition.offset();
    actionTooltip.css({
        top: offset.top + $elPosition.outerHeight() + 11,
        left: offset.left + ($elPosition.outerWidth() - actionTooltip.outerWidth()) / 2,
        cursor: 'pointer'
    }).show();

   

    // Handle action tooltip click
    // $('body').on('click', 'p', myClickHandler);
    actionTooltip.on('click', function (e) {
        e.stopPropagation();
        var origHandlers = $el.data('handlertamkin');
        if (origHandlers) {
            $.each(origHandlers, function(){
                this(e);
            });
        }else{
            $el[0].click();
        }
        
        actionTooltip.remove();
    });
}
// pause and resume translation
var playingImageSrc = {initial:"", new:""};
$(".btn-play").on('click', function(){
    closeOpenCards();
    if ($(this).hasClass('translating')) {
        var image = $(".btn-play img");
        if (!playingImageSrc.initial.length)
            playingImageSrc.initial = image.attr("src");
        playingImageSrc.new = (playingImageSrc.initial === image.attr("src")) ? "https://tamkin.app/assets/tamkin_website/img/player/play.svg" : playingImageSrc.initial;
        image.attr("src", playingImageSrc.new);
    }
});
function handleNonTextClick(e){
    var $el = $(e.target);
    if (outsidePlayer($el) && playerCardActive() && $el.css('cursor').includes('icon-warning')) {
        // e.stopPropagation();
        showWarning();
    }
}
function showWarning(){
    $('#warning-menu.side-menu-card').addClass('active');
}
var playImageSrc = {initial:"", new:""};
function changePlayIcon(play) {
    $(".btn-play").addClass('translating');
    var image = $(".btn-play img");
    if (!playImageSrc.initial.length)
        playImageSrc.initial = image.attr("src");
    playImageSrc.new = (playImageSrc.initial === image.attr("src")) ? "https://tamkin.app/assets/tamkin_website/img/player/pause.svg" : playImageSrc.initial;
    image.attr("src", playImageSrc.new);

    // rate
    rateable(false)
    // simulate translation ended
    if (play) {
        setTimeout(() => {
            $(".btn-play").removeClass('translating');
            image.attr("src", playImageSrc.initial);
            // show rate icon
            rateable(true)
        }, 3000);    
    }
}
function rateable(canRate){
    if (canRate) {
        $('.btn-rate-translate #icon-rate-before').hide();
        $('.btn-rate-translate #icon-rate-after').show();
    }else{
        $('.btn-rate-translate #icon-rate-after').hide();
        $('.btn-rate-translate #icon-rate-before').show();
    }
}
function removeHoverClasses(){
    $('.translatable-tamkin,.non-translatable-tamkin').removeClass('translatable-tamkin non-translatable-tamkin')
}
function backupHref($el){
    if($el.attr('href')){
        $el.data('hreftamkin', $el.attr('href'));
        $el.attr('href', 'javascript:void(0);');
    }
    if($el.attr('onclick')){
        $el.data('onclicktamkin', $el.attr('onclick'));
        $el.removeAttr('onclick');
    }
    if($el.attr('data-bs-toggle')){
        $el.data('data_bs_toggletamkin', $el.attr('data-bs-toggle'));
        $el.removeAttr('data-bs-toggle');
    }
}
function restoreHref($el){
    if($el.data('hreftamkin')){
        $el.attr('href', $el.data('hreftamkin'));
    }
    else if($el.closest('a, button').data('hreftamkin')){
        $el = $el.closest('a, button');
        $el.attr('href', $el.data('hreftamkin'));
    }

    if($el.data('onclicktamkin')){
        $el.attr('onclick', $el.data('onclicktamkin'));
    }
    else if($el.closest('a, button').data('onclicktamkin')){
        $el = $el.closest('a, button');
        $el.attr('onclick', $el.data('onclicktamkin'));
    }

    if($el.data('data_bs_toggletamkin')){
        $el.attr('data-bs-toggle', $el.data('data_bs_toggletamkin'));
    }
    else if($el.closest('a, button').data('data_bs_toggletamkin')){
        $el = $el.closest('a, button');
        $el.attr('data-bs-toggle', $el.data('data_bs_toggletamkin'));
    }
}
// $(document).ready(function () {
function attachPlayerListeners(){
    window.attachedPlayerListeners = true;
    var textElemSelector = "a,button,p,h1,h2,h3,h4,h5,h6,span,mark,li,td,th,lable,legend,strong,em,b,pre,code,abbr,figcaption,address,cite,blockquote,q,dl,dt,dd";
    textElemSelector += ",div,header,aside,main,footer,nav,section,article";
    var textClassSelector = ".transWrap";
    var textSelector = textElemSelector + ',' + textClassSelector;
    var nonTextSelector = ":not(" + textSelector + ")";
    
    $(textSelector).on('mouseenter', function (e) {
        var $el = $(e.target);
        if (outsidePlayer($el) && playerCardActive()) {
            e.stopPropagation();
            removeHoverClasses();
            if ($el.text().trim() != '') {
                $el.addClass('translatable-tamkin'); 
                // extra action for mtp dialog
                if ($el.is('a, button') || $el.closest('a, button').length) {
                    // was commented and uncommented for selection of buttons not its inside span
                    // $el = $el.closest('a, button').length ? $el.closest('a, button') : $el;
                    console.log('e or parent inactive');
                    backupHref($el);
                }
            }else{
                $el.addClass('non-translatable-tamkin'); 
            }
        }
    });
    
    // $(textSelector).on('click.player', {priority: 1}, handleTextClick);
    $('body').on('click.player', textSelector, handleTextClick);
    
    // $(textSelector).on('mouseleave', function (e) {
    $('body').on('mouseleave', '.translatable-tamkin', function (e) {
        var $el = $(e.target);
        if (outsidePlayer($el) && playerCardActive()) {
            e.stopPropagation();
            if ($el.hasClass('translatable-tamkin')) {
                $el.removeClass('translatable-tamkin');
                // extra action for mtp dialog
                // if ($el.is('a, button') || $el.closest('a, button').length) {
                   restoreHref($el)
                // }
            }
    
        }
    });
    
    // $(nonTextSelector).on('click', handleNonTextClick);
    // $('body').on('click', '.non-translatable-tamkin', handleNonTextClick);
    $('body').on('click', handleNonTextClick);

    // Hide action tooltip on document click
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.action-tooltip').length && !$(e.target).is('.action-tooltip')) {
            $('.action-tooltip').remove();
        }
    });

    // made the red cursor the default cursor over the body
    // and make it grean if hover over text-selector
    /* $(nonTextSelector).on('mouseenter', function (e) {
        if (outsidePlayer($(e.target)) && playerCardActive()) {
            e.stopPropagation();
            removeHoverClasses();
            $(e.target).addClass('non-translatable-tamkin');
        }
    });
    $(nonTextSelector).on('mouseleave', function (e) {
        if (outsidePlayer($(e.target)) && playerCardActive()) {
            e.stopPropagation();
            $(e.target).removeClass('non-translatable-tamkin');
        }
    }); */
    
}

$(function () {
    // keep player open over pages
    if(localStorage.getItem('tamkinPlayerOpen')){
        $(".tp-hero-talk").trigger("click"); // or initiatePlayer()ك
    }
    // if(!window.attachedPlayerListeners)
    // attachPlayerListeners();

    $(".btn-rate-translate").on("click", function () {
        closeOpenCards();
    });
    // show rating window
    $(".btn-rate-translate #icon-rate-after").on("click", function () {
        $("#rate-translate-content").show();
    });


    $("#warning-menu.side-menu-card #yes").on("click", function (e) {
        // send feedback ajax request by e.target to the dashboard
        $('#warning-menu.side-menu-card').removeClass('active');
    });
    $("#warning-menu.side-menu-card #no").on("click", function () {
        $('#warning-menu.side-menu-card').removeClass('active');
    });


  

  
    // keyboard
    var keyboardInputs = 'textarea,' + 'input[type="text"],input[type="number"],input[type="email"],input[type="password"],input[type="search"],input[type="tel"],input[type="url"]';
    // var initialKeyboardInput = 'input#firstKeyboard';
    var kbOptions = {
        // arabic and english layouts added by Taha in jquery.keyboard.js file
        layout: 'arabic',
        // acceptOnClose implemented inide jquery.keyboard.js by Taha
        acceptOnClose: true,
        usePreview:false,
        stayOpen: true,
        tabNavigation: true,
        resetDefault: false,
		// openOn: '',
        css: {
            buttonAction: 'ui-state-active2',
            buttonActive: 'ui-state-active2',
        },
    };
    window.keyboardable = false;
    $(keyboardInputs).keyboard(kbOptions)

    var initialKB = $('#tamkinInitialKb').data('keyboard');
    $('#set-keyboard').on('click', function(e){
        window.keyboardable = true;
        $('.ui-keyboard-input').css('font-family', "'SignalFont', sans-serif")
        // show keyboard on screen
        initialKB.reveal();
    });

    $(keyboardInputs).on('beforeVisible',function(e, keyboard, el){
        $(".ui-keyboard .ui-keyboard-keyset").each(function(){
            var lastKey = $(this).find('button:last');
            // lastKey.after('<button href="javascript:void(0)" role="button" type="button" aria-disabled="false" tabindex="-1" class="lang-switch ui-keyboard-button ui-keyboard-1606 ui-state-default ui-corner-all"><span class="ui-keyboard-text">اللغة</span><sub>اللغة</sub></button>')
            lastKey.after('<button href="javascript:void(0)" role="button" type="button" aria-disabled="false" tabindex="-1" class="lang-switch ui-keyboard-button ui-keyboard-1606 ui-state-default ui-corner-all"><span class="ui-keyboard-text"><svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512"><path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"/></svg></i></span></button>')
        });
        $('.lang-switch').on('click', function(e){
            e.preventDefault();
            keyboard.options.layout = keyboard.options.layout == 'english' ? 'arabic' : 'english';
            keyboard.redraw();
        });

        // Drag the keyboard
        var isDragging = false;
        var offsetX, offsetY;
        // Add event listeners for mouse down, move, and up events
        $('.ui-keyboard').on('mousedown touchstart', function (e) {
            isDragging = true;
            var boundingBox = $(this).offset();
            offsetX = e.clientX - boundingBox.left;
            offsetY = e.clientY - boundingBox.top;
        });
    
        $(document).on('mousemove touchmove', function (e) {
            if (isDragging) {
            var x = e.clientX - offsetX;
            var y = e.clientY - offsetY;
    
            // Set the new position of the draggable div
            $('.ui-keyboard').css({ left: x + 'px', top: y + 'px' });
            }
        });
    
        $(document).on('mouseup touchend', function () {
            isDragging = false;
        });
            
    });

});