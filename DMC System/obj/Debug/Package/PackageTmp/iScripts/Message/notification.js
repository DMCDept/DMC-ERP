//Alert with different color
function AlertColor(result, target, att) {

    //< !--Alert with different color-- >
        //<div class="alert alert-success">This is an example top alert. You can edit what u wish. </div>

    var rows = jQuery.parseJSON(result);

    var tag;

    if (rows.length === 0)
        jQuery(target).html("");

    for (i = 0; i < rows.length; ++i)
    {
        var row = rows[i];
        tag += "<div class=alert alert-'";
        var Hint = row["Class"];

        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Danger")
            tag += "danger";
        else if (Hint === "Warning")
            tag += "warning";
        else
            tag += "info";

        tag += "'>";

        tag += row["Message"];
        tag += "</div>";
    }

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "html")
        jQuery(target).after(tag);
    else if (att === "attr")
        jQuery(target).attr(tag);
    else
        jQuery(target).text(tag);
}

//Dissmissal Alert
function AlertDissmissal(result, target, att) {

    //<!--Dissmissal Alert-- >
    //<div class="alert alert-success"> <i class="ti-user"></i> This is an example top alert. You can edit what u wish.
    //<button type="button" class="close" data-dismiss="alert" aria-label="Close"> <span aria-hidden="true">×</span> </button>
    //</div>

    var row = JSON.parse(result);

    var tag;

        //var row = rows[0];
    tag = "<div id='divMessage' class='alert alert-";
    var Hint = row.iClass;

        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Danger")
            tag += "danger";
        else if (Hint === "Warning")
            tag += "warning";
        else
            tag += "info";
        tag += "'><i class='ti-user'></i> ";
        tag += row.iMessage;
        tag += "<button type='button' class='close' data-dismiss='alert' aria-label='Close'> <span aria-hidden='true'>×</span> </button>";
        tag += "</div>";

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "after")
        jQuery(target).after(tag);
    else if (att === "attr")
        jQuery(target).attr(tag);
    else
        jQuery(target).text(tag);
}

function AlertDissmissalText(Msg, Hint, target, att) {

    //<!--Dissmissal Alert-- >
    //<div class="alert alert-success"> <i class="ti-user"></i> This is an example top alert. You can edit what u wish.
    //<button type="button" class="close" data-dismiss="alert" aria-label="Close"> <span aria-hidden="true">×</span> </button>
    //</div>

    var tag;
    tag = "<div id='divMessage' class='alert alert-";

    if (Hint === "Success") {
        tag += "success";
        tag += "'><i class='ti-check'></i> ";
    }
    else if (Hint === "Danger") {
        tag += "danger";
        tag += "'><i class='ti-na'></i> ";
    }
    else if (Hint === "Warning") {
        tag += "warning";
        tag += "'><i class='ti-hand-stop'></i> ";
    }
    else {
        tag += "info";
        tag += "'><i class='ti-thought'></i> ";
    }    
    tag += Msg;
    tag += "<button type='button' class='close' data-dismiss='alert' aria-label='Close'> <span aria-hidden='true'>×</span> </button>";
    tag += "</div>";

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "after")
        jQuery(target).after(tag);
    else
        jQuery(target).text(tag);
}

//Alert with image / icon
function AlertImage(result, target, att) {

    //<!--Alert with image / icon-->
    //<div class="alert alert-warning"> <img src="../../../assets/images/users/1.jpg" width="30" class="rounded-circle" alt="img"> This is an example top alert. You can edit what u wish.
    //<button type="button" class="close" data-dismiss="alert" aria-label="Close"> <span aria-hidden="true">×</span> </button>
    //</div>

    var rows = jQuery.parseJSON(result);

    var tag;

    if (rows.length === 0)
        jQuery(target).html("");

    for (i = 0; i < rows.length; ++i) {
        var row = rows[i];
        tag += "<div class=alert alert-'";
        var Hint = row["Class"];

        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Error")
            tag += "danger";
        else if (Hint === "Success")
            tag += "warning";
        else if (Hint === "warning")
            tag += "warning";
        else
            tag += "info";
        tag += "'><i class='ti-user'></i> ";
        tag += row["Message"];
        tag += "<button type='button' class='close' data-dismiss='alert' aria-label='Close'> <span aria-hidden='true'>×</span> </button>";
        tag += "</div>";
    }

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "html")
        jQuery(target).after(tag);
    else if (att === "attr")
        jQuery(target).attr(tag);
    else
        jQuery(target).text(tag);
}

//Alert with rounded corner
function AlertRoundedCorner(result, target, att) {

    //< !--Alert with rounded corner-- >
    //    <div class="alert alert-success alert-rounded"> <i class="ti-user"></i> This is an example top alert. You can edit what u wish.
    //<button type="button" class="close" data-dismiss="alert" aria-label="Close"> <span aria-hidden="true">×</span> </button>
    //    </div>

    var rows = jQuery.parseJSON(result);

    var tag;

    if (rows.length === 0)
        jQuery(target).html("");

    for (i = 0; i < rows.length; ++i) {
        var row = rows[i];
        tag += "<div class=alert alert-'";
        var Hint = row["Class"];

        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Danger")
            tag += "danger";
        else if (Hint === "warning")
            tag += "warning";
        else
            tag += "info";
        tag += " alert-rounded'><i class='ti-user'></i> ";
        tag += row["Message"];
        tag += "<button type='button' class='close' data-dismiss='alert' aria-label='Close'> <span aria-hidden='true'>×</span> </button>";
        tag += "</div>";
    }

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "html")
        jQuery(target).after(tag);
    else if (att === "attr")
        jQuery(target).attr(tag);
    else
        jQuery(target).text(tag);
}

//Alert with content
function AlertContent(result, target, att) {

        //< !--Alert with content-- >
        //<div class="alert alert-success">
        //<button type="button" class="close" data-dismiss="alert" aria-label="Close"> <span aria-hidden="true">×</span> </button>
        //<h3 class="text-success"><i class="fa fa-check-circle"></i> Success</h3> This is an example top alert. You can edit what u wish. Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.
        //</div>

    var rows = jQuery.parseJSON(result);

    var tag;

    if (rows.length === 0)
        jQuery(target).html("");

    for (i = 0; i < rows.length; ++i) {
        var row = rows[i];
        tag += "<div class=alert alert-'";
        var Hint = row["Class"];

        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Danger")
            tag += "danger";
        else if (Hint === "warning")
            tag += "warning";
        else
            tag += "info";
        tag += "'>";
        tag += "<button type='button' class='close' data-dismiss='alert' aria-label='Close'> <span aria-hidden='true'>×</span> </button>";

        tag += "<h3 class='text-";
        if (Hint === "Success")
            tag += "success";
        else if (Hint === "Danger")
            tag += "danger";
        else if (Hint === "Warning")
            tag += "warning";
        else
            tag += "info";
        tag += "'>";

        if (Hint === "Success")
            tag += "<i class='fa fa-check-circle'></i> Success</h3>";
        else if (Hint === "Warning")
            tag += "<i class='fa fa-exclamation-triangle'></i> Warning</h3>";
        else
            tag += "<i class='fa fa-exclamation-circle'></i> Information</h3>";

        tag += row["Message"];
        tag += "</div>";
    }

    if (att === "html")
        jQuery(target).html(tag);
    else if (att === "val")
        jQuery(target).val(tag);
    else if (att === "before")
        jQuery(target).before(tag);
    else if (att === "html")
        jQuery(target).after(tag);
    else if (att === "attr")
        jQuery(target).attr(tag);
    else
        jQuery(target).text(tag);
}