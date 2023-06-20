jQuery(window).ready(
    function () {
        Language();
    }
);

function Language() {
    var serv = "/iServices/Lang/Language.asmx/GetLangs";

    jQuery.ajax(
        {
            type: "POST",
            url: serv,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "false",
            //timeout: 6000000,
            //cache: "false",
            success: function (response) {
                ShowRow(response.d);
            },
            error: function (response) {
                alert(response.error);
            }

        });

}


function ShowRow(result) {
    var rows = jQuery.parseJSON(result);
    var lang = '';

    for (i = 0; i < rows.length; ++i) {
        var row = rows[i];

        var NodeName = row["NodeName"];
        var Name = row["Name"];
        var NaturalName = row["NaturalName"];
        var Class = row["Class"];
        var Icon = row["Icon"];
        var NativeName = row["NativeName"];
        var Direction = row["Direction"];

        lang += '<a href="';
        lang += '/iUtilities/ChangeLang.aspx?Lang='; 
        lang += NodeName;
        lang += '" data-toggle="tooltip" title="';
        lang += NaturalName;
        lang += '" data-original-title="';
        lang += NaturalName;
        lang += '"> <i aria-hidden="true" class="';
        lang += Class;
        lang += '"></i> </a>';
    }

    $('#divLanguages').html(lang);
}
