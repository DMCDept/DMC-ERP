
//DivisionQID
function selectDivisionsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadDivision').removeClass('d-none');

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//DivisionQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Divisions.asmx/iCnt_Divisions_Sp_Qry";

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
                initDivisionsCommands(response.d);
                jQuery('#loadDivision').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectDivision", "after");
            }
        });


}

function initDivisionsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectDivision').html();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectDivision", "after");
        return;
    }
    
    let divisionoption = '<option value="">Select Division</option>\n';
    divisionoption += '<optgroup id="optgroupdivisionoptions" label="Divisions List">\n';

    if (rows.iData.length === 0) {
        divisionoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        divisionoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    divisionoption += '</optgroup>';
    jQuery('#SelectDivision').append(divisionoption);
}
