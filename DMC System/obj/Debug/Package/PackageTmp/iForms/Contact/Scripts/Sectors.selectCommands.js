
//SectorQID
function selectSectorCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSector").removeClass();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//SectorQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Sectors.asmx/iCnt_Sectors_Sp_Qry";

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
                initSectorCommands(response.d);
                $("#loadSector").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectSector", "after");
            }
        });


}

function initSectorCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#SelectSector').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectSector", "after");
        return;
    }
    
    let sectoroption = '<option value="">Select Sector</option>\n';
    sectoroption += '<optgroup id="optgroupsectoroptions" label="Sector List">\n';

    if (rows.iData.length === 0) {
        sectoroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let SectorName = row["Name"];
        sectoroption += '<option value="' + iQID + '">' + SectorName + '</option>\n';
    }
    sectoroption += '</optgroup>';
    jQuery('#SelectSector').append(sectoroption);
}