$(document).ready(function() {
    var envelope = $("#envelope");
    var btn_open = $("#open");
    var btn_reset = $("#reset");
    var currentPage = 1;
    var totalPages = 2;

    envelope.click(function() {
        openEnvelope();
    });
    btn_open.click(function() {
        openEnvelope();
    });
    btn_reset.click(function() {
        closeEnvelope();
    });

    $("#next-page").click(function() {
        if (currentPage < totalPages) {
            currentPage++;
            updatePage();
        }
    });

    $("#prev-page").click(function() {
        if (currentPage > 1) {
            currentPage--;
            updatePage();
        }
    });

    function openEnvelope() {
        envelope.addClass("open")
            .removeClass("close");
    }

    function closeEnvelope() {
        envelope.addClass("close")
            .removeClass("open");
    }

    function updatePage() {
        $("#current-page").text(currentPage);
        $(".page").removeClass("active");
        $(".page" + currentPage).addClass("active");
    }

})