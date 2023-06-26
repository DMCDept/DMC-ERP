
//ElementQID
function selectElementCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let element = jQuery('#SelectElement').val();

    if (element !== 'Load') {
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
    argument.push('');//TypeQID
    argument.push('');//CurrencyQID
    argument.push('');//PayrollQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                initElementCommands(response.d);
                jQuery('#loadElement').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectElement", "after");
            }
        });


}

function initElementCommands(result) { 

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupelementoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectElement", "after");
        return;
    }

    let elementoption = '<optgroup id="optgroupelementoptions" label="Element List">\n';

    if (rows.iData.length === 0) {
        elementoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ElementName = row["Name"];
        elementoption += '<option value="' + iQID + '">' + ElementName + '</option>\n';
    }
    elementoption += '</optgroup>';
    jQuery('#SelectElement').append(elementoption);
}
