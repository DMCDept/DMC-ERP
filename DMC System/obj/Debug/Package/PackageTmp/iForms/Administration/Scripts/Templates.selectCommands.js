
//TemplateQID
function selectTemplateCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let template = jQuery('#SelectTemplate').val();

    if (template !== 'Load') {
        return;
    }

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


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectTemplate", "after");
        return;
    }
    
    let templateoption = '<optgroup id="optgrouptemplateoptions" label="Template List">\n';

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

function initTemplateQID(argu) {
    jQuery('#labelTemplateQID').text(argu);
    if (argu !== "Load") getTemplateName(argu);
    if (argu === "Load") {
        jQuery('#labelTemplateQID').text('Please Select TemplateQID');
        $("#loadTemplates").removeClass(["d-none"]);
    }
}

function getTemplateName(iQID) {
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
    argument.push(iQID);//iQID
    argument.push('');//TemplateQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                initTemplateName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectTemplate", "after");
            }
        });


}

function initTemplateName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTemplates", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TemplateQID = row["iQID"];
    var TemplateQID_Name = row["Name"];

    $('#inputhiddenTemplateName').val(TemplateQID_Name);
}
