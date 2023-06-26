
//TemplateQID
function selectTemplateCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//TemplateQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Templates.asmx/iCnt_Templates_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initTemplateCommands(response.d);
                $("#loadTemplates").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectTemplate", "after");
            }
        });


}

function initTemplateCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#SelectTemplate").html('');


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectTemplate", "after");
        return;
    }
    
    let templateoption = '<option value="">Select Template</option>\n';
    templateoption += '<optgroup id="optgrouptemplateoptions" label="Template List">\n';

    if (rows.iData.length === 0) {
        templateoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TemplateName = row["Name"];
        templateoption += '<option value="' + iQID + '">' + TemplateName + '</option>\n';
    }
    templateoption += '</optgroup>';
    jQuery('#SelectTemplate').append(templateoption);
}



