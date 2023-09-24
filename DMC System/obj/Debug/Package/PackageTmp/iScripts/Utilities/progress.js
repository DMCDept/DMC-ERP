//Alert with different color
function ShowProgressSmall(target) {

    //<div id="divShowProgress" class="modal bs-example-modal-sm" tabindex="-1" role="dialog" aria-labelledby="mySmallModalLabel" aria-hidden="true">
    //    <div class="modal-dialog modal-sm">
    //        <div class="modal-content">
    //            <div class="modal-header">
    //                <h4 class="modal-title" id="mySmallModalLabel">Small modal</h4>
    //                <button type="button" class="close" data-dismiss="modal" aria-hidden="true">×</button>
    //            </div>
    //            <div class="modal-body"> content will be here </div>
    //        </div>
    //        <!-- /.modal-content -->
    //                                </div>
    //    <!-- /.modal-dialog -->
    //                            </div>


    var tag;
    tag = "<div id=\"divShowProgress\" class=\"modal bs-example-modal-sm show\" tabindex=\"-1\" role=\"dialog\" aria-labelledby=\"mySmallModalLabel\" style=\"display: block; padding-right: 17px;\" aria-modal=\"true\">\n";
    tag += "<div class=\"modal-dialog modal-sm modal-dialog-centered\">\n";
    tag += "<div class=\"modal-content\">\n";
    tag += "<div class=\"modal-header\">\n";
    tag += "<h4 class=\"modal-title\" id=\"mySmallModalLabel\">Please wait...</h4>\n";
    tag += "</div>\n";
    tag += "<div class=\"modal-body\">\n";
    //tag += "Test";
    tag += "<div class=\"spinner-grow\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-primary\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-secondary\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-success\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-danger\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-warning\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "<div class=\"spinner-grow text-info\" role=\"status\"><span class=\"sr-only\">Loading...</span></div>\n";
    tag += "</div >\n";
    tag += "</div>\n";
    tag += "</div>\n";
    tag += "</div>\n";
    jQuery(target).after(tag);
}




