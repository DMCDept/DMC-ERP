
//RepQID 
function selectRepCommands(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (Argu !== 'Load') {
        return;
    }
    jQuery('#loadRep').removeClass('d-none');
    jQuery('#LoadSelectRep').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Reps.asmx/iCnt_Reps_Sp_Qry";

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
                initRepCommands(response.d);
                jQuery('#loadRep').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectRep", "after");
            }
        });


}

function initRepCommands(result) { 

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectRep", "after");
        return;
    }

    let repsoption = '<optgroup id="optgrouprepsoptions" label="Rep List">\n';

    if (rows.iData.length === 0) {
        repsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let RepName = row["Name"];
        repsoption += '<option value="' + iQID + '">' + RepName + '</option>\n';
    }
    repsoption += '</optgroup>';
    jQuery('#SelectRep').append(repsoption);
}
