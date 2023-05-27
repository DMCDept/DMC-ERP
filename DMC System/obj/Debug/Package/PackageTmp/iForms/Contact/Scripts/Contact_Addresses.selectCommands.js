//TypeQID
function selectTypeCommands(argu) {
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
    jQuery('#loadType').removeClass('d-none');
    jQuery('#LoadSelectType').remove();

    var argument = [];
    argument.push('');//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Address_Types.asmx/iCnt_Address_Types_Sp_Qry";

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
                initTypeCommands(response.d);
                jQuery('#loadType').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "after");
            }
        });


}

function initTypeCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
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
    jQuery('#SelectType').append(typesoption);
}

//ZoneQID
function selectZoneCommands(argu) {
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
    jQuery('#loadZone').removeClass('d-none'); 
    jQuery('#LoadSelectZone').remove();


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//CountryQID 
    argument.push('');//ZoneQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Zones.asmx/iBas_Zones_Sp_Qry";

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
                initZoneCommands(response.d);
                jQuery('#loadZone').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectZone", "after");
            }
        });


}

function initZoneCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectZone", "after");
        return;
    }

    let zonesoption = '<optgroup id="optgroupzonesoptions" label="Zone List">\n';

    if (rows.iData.length === 0) {
        zonesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ZoneName = row["Name"];
        zonesoption += '<option value="' + iQID + '">' + ZoneName + '</option>\n';
    }
    zonesoption += '</optgroup>';
    jQuery('#SelectZone').append(zonesoption);
}
