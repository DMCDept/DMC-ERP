//TypeQID
function SelectContactTypeCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    if (argu !== "Load") { return; }
    jQuery('#loadContactType').removeClass('d-none');
    jQuery('#LoadSelectContactType').remove();

    var argument = [];
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/ContactTypes.asmx/iCnt_Contact_Types_Sp_Qry";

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
                initContactTypeCommands(response.d);
                jQuery('#loadContactType').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContactType", "after");
            }
        });


}

function initContactTypeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContactType", "after");
        return;
    }

    let typesoption = '<optgroup id="optgrouptypesoptions" label="Type List">\n';

    if (rows.iData.length === 0) {
        typesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let TypeName = row["Name"];
        typesoption += '<option value="' + iQID + '">' + TypeName + '</option>\n';
    }
    typesoption += '</optgroup>';
    jQuery('#SelectContactType').append(typesoption);
}
